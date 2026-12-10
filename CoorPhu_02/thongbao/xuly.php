<?php

interface Notification
{
    public function send(string $msg): void;
}

class EmailNotification implements Notification
{
    public function send(string $msg): void
    {
        echo "Gửi Email: [{$msg}]";
    }
}

class SMSNotification implements Notification
{
    public function send(string $msg): void
    {
        echo "Gửi SMS: [{$msg}]";
    }
}

$message = trim($_POST['message'] ?? '');
$type = $_POST['type'] ?? '';

if ($message === '' || !in_array($type, ['email', 'sms'], true)) {
    http_response_code(400);
    $result = 'Dữ liệu thông báo không hợp lệ.';
} else {
    $notification = $type === 'email'
        ? new EmailNotification()
        : new SMSNotification();

    ob_start();
    $notification->send($message);
    $result = ob_get_clean();
}

require __DIR__ . '/ketqua.php';