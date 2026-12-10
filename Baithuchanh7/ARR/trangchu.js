let lop = ["welcome lop A", "welcome lop B", "welcome lop C"];

let classList = document.getElementById("classList");

for (let i = 0; i < lop.length; i++) {
    let listlop = `
        <div class="col-12 col-md-4 mb-3">
            <div class="card h-100 shadow-sm border-primary">
                <div class="card-body text-center">
                    <h5 class="card-title text-primary">${lop[i]}</h5>
                </div>
            </div>
        </div>
    `;
    classList.innerHTML += listlop;
}