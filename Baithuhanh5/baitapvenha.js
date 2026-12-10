let currentId = 2;


function addProduct() {

    const name = document.getElementById('productName').value.trim();
    const quantity = parseFloat(document.getElementById('quantity').value) || 0;
    const unitPrice = parseFloat(document.getElementById('unitPrice').value) || 0;
    const discount = parseFloat(document.getElementById('discount').value) || 0;

    if (!name) {
        alert('Vui lòng nhập tên sản phẩm!');
        return;
    }

    currentId++;


    const subtotal = quantity * unitPrice * (1 - discount / 100);

    const tableBody = document.getElementById('productTableBody');
    const newRow = document.createElement('tr');

    newRow.innerHTML = `
        <td>${currentId}</td>
        <td>${name}</td>
        <td>${quantity}</td>
        <td>$${unitPrice}</td>
        <td>${discount}</td>
        <td>$${subtotal}</td>
    `;

    tableBody.appendChild(newRow);
}

function clearForm() {
    document.getElementById('productName').value = '';
    document.getElementById('quantity').value = '';
    document.getElementById('unitPrice').value = '';
    document.getElementById('discount').value = '';
}