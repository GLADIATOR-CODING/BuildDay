let text = document.getElementById("texty-area");
let add = document.getElementById("add-btn");
let ul = document.getElementById("listquote");
let empty = document.getElementById('emptyState');

function saveData() {
    const quotes = [];
    document.querySelectorAll('#listquote li').forEach(li => {
        quotes.push(li.innerText);
    });
    localStorage.setItem("myQuotes", JSON.stringify(quotes));
}

function loadData() {
    const storedQuotes = JSON.parse(localStorage.getItem("myQuotes"));

    if (storedQuotes && storedQuotes.length > 0) {
        storedQuotes.forEach(quote => {
            let li = document.createElement("li");
            li.innerHTML = `${quote} <i class="fa-solid fa-trash"></i>`;
            ul.appendChild(li);
        });
        if (empty) empty.style.display = "none";
    }
}

add.addEventListener("click", function () {
    let value = text.value;
    if (value == "") {
        window.alert("Quotes can't be empty, can it?");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `${value} <i class="fa-solid fa-trash"></i>`;
    ul.appendChild(li);

    saveData();

    text.value = "";
    if (empty) {
        empty.style.display = "none";
    }
});

ul.addEventListener('click', function (e) {
    if (e.target.classList.contains("fa-trash")) {
        let li = e.target.parentElement;
        li.remove();
        saveData();
    }

    if (ul.children.length === 0 && empty) {
        empty.style.display = 'block';
    }
});

loadData();