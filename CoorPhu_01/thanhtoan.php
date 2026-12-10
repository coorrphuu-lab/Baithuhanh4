<?php

declare(strict_types=1);

// --- PHẦN 1: THIẾT LẬP KHUÔN MẪU ---
abstract class Payment
{
    // Phương thức trừu tượng: Ép buộc mọi lớp con phải định nghĩa lại hàm pay()
    abstract public function pay(float|int $amount): void;
}

class VisaPayment extends Payment
{
    public function pay(float|int $amount): void
    {
        echo "Visa paid \${$amount}" . PHP_EOL;
    }
}

class MomoPayment extends Payment
{
    public function pay(float|int $amount): void
    {
        echo "Momo paid \${$amount}" . PHP_EOL;
    }
}

class PaypalPayment extends Payment
{
    public function pay(float|int $amount): void
    {
        echo "Paypal paid \${$amount}" . PHP_EOL;
    }
}

// --- PHẦN 2: SỬ DỤNG & KIỂM THỬ (Tính Đa hình) ---
/** @var Payment[] $payments */
$payments = [
    new VisaPayment(),
    new MomoPayment(),
    new PaypalPayment(),
];

foreach ($payments as $method) {
    $method->pay(100);
}

/* Kết quả in ra màn hình:
Visa paid $100
Momo paid $100
Paypal paid $100
*/