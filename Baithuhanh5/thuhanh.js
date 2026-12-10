function dientich(chieuDai, chieuRong) {
    return chieuDai * chieuRong;
}

function chuvi(chieuDai, chieuRong) {
    return (chieuDai + chieuRong) * 2;
}
while (true) {
    var a = parseFloat(prompt("Nhập chiều dài:"));
    if (isNaN(a) || a <= 0) {
        alert("Chiều dài không hợp lệ. Vui lòng nhập một số dương.");
        continue;
    }

    var b = parseFloat(prompt("Nhập chiều rộng:"));
    if (isNaN(b) || b <= 0) {
        alert("Chiều rộng không hợp lệ. Vui lòng nhập một số dương.");
        continue;
    }


    alert("Diện tích: " + dientich(a, b));
    alert("Chu vi: " + chuvi(a, b));
}