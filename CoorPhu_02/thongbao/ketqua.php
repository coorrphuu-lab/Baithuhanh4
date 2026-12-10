<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kết quả thông báo</title>
</head>
<body>
    <p><?php echo htmlspecialchars($result ?? '', ENT_QUOTES, 'UTF-8'); ?></p>
</body>
</html>