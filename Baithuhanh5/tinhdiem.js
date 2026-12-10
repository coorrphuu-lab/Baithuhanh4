function checkdiem() {
    let hk1 = parseFloat(document.getElementById('hk1').value);
    let hk2 = parseFloat(document.getElementById('hk2').value);

    if (isNaN(hk1) || isNaN(hk2)) {
        alert("Vui lòng nhập đầy đủ điểm học kỳ 1 và học kỳ 2!");
        return;
    }

    let dtb = (hk1 + hk2 * 2) / 3;

    document.getElementById('diemTB').innerText = dtb.toFixed(2);

    let xepLoai = "";
    if (dtb >= 8.0) {
        xepLoai = "Giỏi";
    } else if (dtb >= 6.5) {
        xepLoai = "Khá";
    } else if (dtb >= 5.0) {
        xepLoai = "Trung bình";
    } else {
        xepLoai = "Yếu";
    }


    document.getElementById('xl').innerText = xepLoai;
}