<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thông báo</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f5f5f5;
            margin: 0;
            padding: 40px 20px;
        }

        form {
            max-width: 520px;
            margin: 0 auto;
            padding: 28px;
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 8px;
        }

        h1 {
            margin-top: 0;
            text-align: center;
        }

        label {
            display: block;
            margin-bottom: 8px;
        }

        input[type="text"] {
            width: 100%;
            padding: 10px;
            box-sizing: border-box;
            margin-bottom: 20px;
        }

        .notification-type {
            margin-bottom: 20px;
        }

        .notification-type label {
            display: inline-block;
            margin-right: 24px;
        }

        button {
            display: block;
            width: 100%;
            padding: 10px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <form action="xuly.php" method="post">
        <h1>Thông báo</h1>

        <label for="message">Nội dung thông báo</label>
        <input type="text" id="message" name="message" required>

        <div class="notification-type">
            <label>
                <input type="radio" name="type" value="email" checked>
                Email
            </label>
            <label>
                <input type="radio" name="type" value="sms">
                SMS
            </label>
        </div>

        <button type="submit">OK</button>
    </form>
</body>
</html>