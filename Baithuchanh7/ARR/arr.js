var man = [{
        id: 1,
        name: "The Cosmo (Đen) Quần short khaki",
        code: "TC1025011BA",
        price: "250.000",
        image: "https://tse2.mm.bing.net/th/id/OIP.DeI5UuP22Zs041Y7HxwF6QHaHa?r=0&pid=Api&h=220&P=0"
    },
    {
        id: 2,
        name: "Quần baggy đen sang trọng QQ ",
        code: "TC1025011BA",
        price: "398.000",
        image: "https://tse4.mm.bing.net/th/id/OIP.MT3q_VF705HvxXTQDNFE4AHaHa?r=0&pid=Api&h=220&P=0"
    },
    {
        id: 3,
        name: "The Cosmo (Đen) Quần short khaki",
        code: "TC1025011BA",
        price: "300.000",
        image: "https://tse2.mm.bing.net/th/id/OIP.MOs2RSUZ7aPCHOkbhvuVgAHaHa?r=0&pid=Api&h=220&P=0"
    },
    {
        id: 4,
        name: "The Cosmo (Đen) Quần short khaki",
        code: "TC1025011BA",
        price: "300.000",
        image: "https://tse4.mm.bing.net/th/id/OIP.3uDYlBuBRvvhiPtm43Xg6AHaHa?r=0&pid=Api&h=220&P=0"
    }
];

var woment = [{
        id: 1,
        name: "Váy Fashion",
        code: "TC1025011BA",
        price: "250.000",
        image: "https://tse2.mm.bing.net/th/id/OIP.ApYExHGdl_zgn0-KKd9s3gHaHa?r=0&pid=Api&h=220&P=0"
    },
    {
        id: 2,
        name: "Áo thun phối váy ngắn ",
        code: "TC1025011BA",
        price: "398.000",
        image: "https://tse1.mm.bing.net/th/id/OIP._gumWoAjHyeboavqtldvPgHaHL?r=0&pid=Api&h=220&P=0"
    },
    {
        id: 3,
        name: "Áo khoác",
        code: "TC1025011BA",
        price: "300.000",
        image: "https://tse1.mm.bing.net/th/id/OIP.cb3BaaGR1OcMbL5AgQXLnAHaFe?r=0&pid=Api&h=220&P=0"
    },
    {
        id: 4,
        name: "Áo thun",
        code: "TC1025011BA",
        price: "300.000",
        image: "https://tse4.mm.bing.net/th/id/OIP.__9bWFZiujVezty20Jf2dgHaLG?r=0&pid=Api&h=220&P=0"
    }
];

function listProducts() {
    // 1. Duyệt qua mảng sản phẩm nam (man)
    for (let i = 0; i <= man.length - 1; i++) {
        var demo = '<div class="col-3">';
        demo += '<div class="card" style="width: 18rem;">';
        demo += '<img src="' + man[i].image + '" class="card-img-top" style="height: 400px;">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + man[i].name + '</h5>';
        demo += '<p class="card-text">' + man[i].price + '</p>';
        demo += '<a href="#" class="btn btn-primary" onclick="oder()">Đặt mua</a>';
        demo += '</div>';
        demo += '</div>'
        demo += '</div>';

        console.log(demo);
        // Lấy thẻ HTML có id="men" và nối chuỗi HTML sản phẩm vào
        document.getElementById("men").innerHTML += demo;
    }

    // 2. Duyệt qua mảng sản phẩm nữ (woment)
    for (let i = 0; i <= woment.length - 1; i++) {
        var demo = '<div class="col-3">';
        demo += '<div class="card" style="width: 18rem;">';
        demo += '<img src="' + woment[i].image + '" class="card-img-top" style="height: 400px;">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + woment[i].name + '</h5>';
        demo += '<p class="card-text">' + woment[i].price + '</p>';
        demo += '<a href="#" class="btn btn-primary" onclick="oder()">Đặt mua</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';

        console.log(demo);
        // Lấy thẻ HTML có id="woment" và nối chuỗi HTML sản phẩm vào
        document.getElementById("woment").innerHTML += demo;
    }
}

// Hàm xử lý khi bấm nút "Đặt mua"
function oder() {
    alert("thank you your order ");
}