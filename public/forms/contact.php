<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as MailerException;
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, string $message): void
{
    http_response_code($status);
    echo json_encode(['message' => $message]);
    exit;
}

function post_value(string $key): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

function recent_timestamps(mixed $value, int $cutoff): array|false
{
    if (!is_array($value)) return false;

    $recent = [];
    foreach ($value as $timestamp) {
        if (!is_int($timestamp)) return false;
        if ($timestamp > $cutoff) $recent[] = $timestamp;
    }

    return $recent;
}

function rate_limit_allows(string $remoteAddress): bool
{
    $path = sys_get_temp_dir() . '/portfolio-contact-' . hash('sha256', __DIR__) . '.json';
    $file = @fopen($path, 'c+');
    if ($file === false) {
        error_log('Portfolio contact form could not open its rate-limit store.');
        respond(503, 'The contact form is temporarily unavailable. Please try again later.');
    }

    if (!@chmod($path, 0600) || !flock($file, LOCK_EX)) {
        fclose($file);
        error_log('Portfolio contact form could not lock its rate-limit store.');
        respond(503, 'The contact form is temporarily unavailable. Please try again later.');
    }

    $contents = stream_get_contents($file);
    if ($contents === false) {
        flock($file, LOCK_UN);
        fclose($file);
        error_log('Portfolio contact form could not read its rate-limit store.');
        respond(503, 'The contact form is temporarily unavailable. Please try again later.');
    }

    $state = $contents === '' ? ['global' => [], 'clients' => []] : json_decode($contents, true);
    if (
        ($contents !== '' && json_last_error() !== JSON_ERROR_NONE)
        || !is_array($state)
        || !isset($state['global'], $state['clients'])
        || !is_array($state['clients'])
    ) {
        flock($file, LOCK_UN);
        fclose($file);
        error_log('Portfolio contact form found an invalid rate-limit store.');
        respond(503, 'The contact form is temporarily unavailable. Please try again later.');
    }

    $cutoff = time() - 3600;
    $global = recent_timestamps($state['global'], $cutoff);
    if ($global === false) {
        flock($file, LOCK_UN);
        fclose($file);
        error_log('Portfolio contact form found invalid global rate-limit data.');
        respond(503, 'The contact form is temporarily unavailable. Please try again later.');
    }

    $clients = [];
    foreach ($state['clients'] as $key => $timestamps) {
        if (!is_string($key) || ($recent = recent_timestamps($timestamps, $cutoff)) === false) {
            flock($file, LOCK_UN);
            fclose($file);
            error_log('Portfolio contact form found invalid client rate-limit data.');
            respond(503, 'The contact form is temporarily unavailable. Please try again later.');
        }
        if ($recent !== []) $clients[$key] = $recent;
    }

    $clientKey = hash('sha256', $remoteAddress);
    $clientTimestamps = $clients[$clientKey] ?? [];
    if (count($global) >= 100 || count($clientTimestamps) >= 5) {
        flock($file, LOCK_UN);
        fclose($file);
        return false;
    }

    $now = time();
    $global[] = $now;
    $clients[$clientKey][] = $now;
    $encoded = json_encode(['global' => $global, 'clients' => $clients]);
    if ($encoded === false || !rewind($file) || !ftruncate($file, 0)) {
        flock($file, LOCK_UN);
        fclose($file);
        error_log('Portfolio contact form could not update its rate-limit store.');
        respond(503, 'The contact form is temporarily unavailable. Please try again later.');
    }

    $written = fwrite($file, $encoded);
    $flushed = fflush($file);
    flock($file, LOCK_UN);
    fclose($file);
    if ($written !== strlen($encoded) || !$flushed) {
        error_log('Portfolio contact form could not save its rate-limit store.');
        respond(503, 'The contact form is temporarily unavailable. Please try again later.');
    }

    return true;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'This endpoint only accepts form submissions.');
}

$name = post_value('name');
$email = post_value('email');
$subject = post_value('subject');
$message = post_value('message');
$trap = post_value('_leave_blank');
$startedAt = filter_var(post_value('_form_started_at'), FILTER_VALIDATE_INT);
$elapsed = $startedAt === false ? 0 : time() - $startedAt;

if ($trap !== '' || $elapsed < 3 || $elapsed > 86400) {
    respond(422, 'Your message could not be submitted. Please try again.');
}

if ($name === '' || $email === '' || $subject === '' || $message === '') {
    respond(422, 'Please complete every field in the contact form.');
}

if (
    filter_var($email, FILTER_VALIDATE_EMAIL) === false
    || preg_match('/[\r\n]/', $name . $email . $subject)
) {
    respond(422, 'Please enter a valid email address and message details.');
}

if (strlen($name) > 200 || strlen($email) > 254 || strlen($subject) > 200 || strlen($message) > 10000) {
    respond(422, 'Please shorten your message and try again.');
}

$recipient = getenv('PORTFOLIO_CONTACT_EMAIL') ?: 'angelikasntiago@gmail.com';
$sender = getenv('SMTP_FROM_EMAIL') ?: '';
$host = getenv('SMTP_HOST') ?: '';
$username = getenv('SMTP_USERNAME') ?: '';
$password = getenv('SMTP_PASSWORD') ?: '';
$port = filter_var(getenv('SMTP_PORT') ?: '587', FILTER_VALIDATE_INT, [
    'options' => ['min_range' => 1, 'max_range' => 65535],
]);
$encryption = strtolower(getenv('SMTP_ENCRYPTION') ?: 'tls');

if (
    $host === ''
    || $username === ''
    || $password === ''
    || filter_var($recipient, FILTER_VALIDATE_EMAIL) === false
    || filter_var($sender, FILTER_VALIDATE_EMAIL) === false
    || $port === false
    || !in_array($encryption, ['tls', 'ssl'], true)
) {
    error_log('Portfolio contact form has incomplete or invalid SMTP configuration.');
    respond(503, 'The contact form is not configured correctly. Please email me directly.');
}

$autoload = dirname(__DIR__, 2) . '/vendor/autoload.php';
if (!is_file($autoload)) {
    error_log('Portfolio contact form could not find Composer dependencies.');
    respond(503, 'The contact form is temporarily unavailable. Please email me directly.');
}
require_once $autoload;

if (!rate_limit_allows($_SERVER['REMOTE_ADDR'] ?? 'unknown')) {
    respond(429, 'Too many messages were submitted from this connection. Please try again later.');
}

try {
    $mailer = new PHPMailer(true);
    $mailer->isSMTP();
    $mailer->Host = $host;
    $mailer->SMTPAuth = true;
    $mailer->Username = $username;
    $mailer->Password = $password;
    $mailer->SMTPSecure = $encryption === 'ssl'
        ? PHPMailer::ENCRYPTION_SMTPS
        : PHPMailer::ENCRYPTION_STARTTLS;
    $mailer->Port = $port;
    $mailer->Timeout = 15;
    $mailer->CharSet = PHPMailer::CHARSET_UTF8;
    $mailer->setFrom($sender, 'Angelika Santiago Portfolio');
    $mailer->addAddress($recipient);
    $mailer->addReplyTo($email, $name);
    $mailer->Subject = 'Portfolio inquiry: ' . $subject;
    $mailer->Body = "Name: {$name}\nEmail: {$email}\nSubject: {$subject}\n\n{$message}";
    $mailer->isHTML(false);
    $mailer->send();
} catch (MailerException $error) {
    error_log('Portfolio contact form SMTP delivery failed.');
    respond(502, 'Your message could not be sent right now. Please email me directly.');
}

respond(200, 'Your message has been sent. Thank you!');
