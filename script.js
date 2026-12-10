let orderButton = document.getElementById("orderButton");
let staffButton = document.getElementById("staffButton");
let menuButton = document.getElementById("menuButton");

orderButton.addEventListener("click", function() {
    alert("Barcha buyurtmalar ro'yxati ochildi!");
});

staffButton.addEventListener("click", function() {
    let name = prompt("Yangi xodim ismini kiriting:");

    if (name != null && name != "") {
        let staffList = document.getElementById("staffList");

        staffList.innerHTML += `
            <div class="staff-card">
                <div class="staff-avatar">${name[0].toUpperCase()}</div>
                <div>
                    <h3>${name}</h3>
                    <p>Yangi xodim</p>
                    <span class="staff-online">Ishda</span>
                </div>
            </div>
        `;

        alert("Yangi xodim qo'shildi!");
    } else {
        alert("Ism kiritilmadi!");
    }
});

menuButton.addEventListener("click", function() {
    let foodName = prompt("Yangi taom nomini kiriting:");

    if (foodName != null && foodName != "") {
        alert(foodName + " menyuga qo'shish uchun kiritildi!");
    } else {
        alert("Taom nomini kiritmadingiz!");
    }
});

let today = new Date();

document.getElementById("todayDate").innerHTML =
    today.toLocaleDateString("uz-UZ");