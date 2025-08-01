//  ALL VARIABLES AND DOC SELECTIONS

let addNote = document.querySelector("#add-note");
let formContainer = document.querySelector(".form-container");
let form = document.querySelector(".form");
const imageUrlInput = document.querySelector('input[placeholder="https://example.com/photo.jpg"]');
const fullNameInput = document.querySelector('input[placeholder="Enter full name"]');
const homeTownInput = document.querySelector('input[placeholder="Enter home town"]');
const purposeInput = document.querySelector('input[placeholder="e.g., quick appointment note"]');

const categoryRadios = document.querySelectorAll('input[name="purpose"]');
const createBtn = document.querySelector('.create');
const closeBtn = document.querySelector('.closeForm');

const stack = document.querySelector('.stack');
const upBtn = document.querySelector(".upBtn")
const downBtn = document.querySelector(".downBtn")

// CODE STARTS HERE

function saveToLocalStorage(obj) {
    // purane localStorage data nikalo
    if (localStorage.getItem("tasks") === null) {
        let oldTasks = [];
        oldTasks.push(obj);
        localStorage.setItem("tasks", JSON.stringify(oldTasks));
    }
    else {
        let oldTasks = localStorage.getItem("tasks");
        oldTasks = JSON.parse(oldTasks);
        oldTasks.push(obj);
        localStorage.setItem("tasks", JSON.stringify(oldTasks));
    }
}

addNote.addEventListener("click", function () {
    formContainer.style.display = "flex";
})

closeBtn.addEventListener("click", function () {
    formContainer.style.display = "none";
})

form.addEventListener("submit", function (evt) {
    evt.preventDefault();
    const imageUrl = imageUrlInput.value.trim();
    const fullName = fullNameInput.value.trim();
    const homeTown = homeTownInput.value.trim();
    const purpose = purposeInput.value.trim();

    let selected = false;
    categoryRadios.forEach(function (cat) {
        if (cat.checked) {
            selected = cat.value;
        }

    });


    if (imageUrl === "" || fullName === "" || homeTown === "" || purpose === "") {
        alert("Please fill all the text fields.");
        return;
    }

    if (!selected) {
        alert("Please select a category.");
        return;
    }

    saveToLocalStorage({
        imageUrl,
        fullName,
        purpose,
        homeTown,
        selected,
    });

    form.reset();
    formContainer.style.display = "none";
    showCards();
});

function showCards() {
    stack.innerHTML = "";
    let allTasks = JSON.parse(localStorage.getItem("tasks"));

    allTasks.forEach(function (task) {
        const card = document.createElement('div');
        card.classList.add('card');

        // --- Image Container ---
        const imgContainer = document.createElement('div');
        imgContainer.classList.add('img-container');

        const img = document.createElement('img');
        img.src = task.imageUrl;
        img.alt = "";

        // Append img to imgContainer
        imgContainer.appendChild(img);

        // --- Name Section ---
        const nameDiv = document.createElement('div');
        nameDiv.classList.add('name');

        const h4 = document.createElement('h4');
        h4.innerText = task.fullName;

        // --- Details 1 (Home Town) ---
        const details1 = document.createElement('div');
        details1.classList.add('details');

        const homeTownLabel = document.createElement('p');
        homeTownLabel.innerText = "Home Town";

        const homeTownValue = document.createElement('p');
        homeTownValue.innerText = task.homeTown;

        details1.appendChild(homeTownLabel);
        details1.appendChild(homeTownValue);

        // --- Details 2 (Bookings) ---
        const details2 = document.createElement('div');
        details2.classList.add('details');

        const bookingsLabel = document.createElement('p');
        bookingsLabel.innerText = "Purpose";

        const bookingsValue = document.createElement('p');
        bookingsValue.innerText = task.purpose;

        details2.appendChild(bookingsLabel);
        details2.appendChild(bookingsValue);

        // Append h4 and details to nameDiv
        nameDiv.appendChild(h4);
        nameDiv.appendChild(details1);
        nameDiv.appendChild(details2);

        // --- Buttons Section ---
        const buttonsDiv = document.createElement('div');
        buttonsDiv.classList.add('buttons');

        // Call Button
        const callBtn = document.createElement('button');
        callBtn.classList.add('callbtn');
        callBtn.innerHTML = '<i class="ri-phone-line"></i>Call';

        // Message Button
        const messageBtn = document.createElement('button');
        messageBtn.classList.add('messagebtn');
        messageBtn.innerText = 'Message';

        // Append buttons
        buttonsDiv.appendChild(callBtn);
        buttonsDiv.appendChild(messageBtn);

        // --- Build Card Structure ---
        card.appendChild(imgContainer);
        card.appendChild(nameDiv);
        card.appendChild(buttonsDiv);

        // --- Prepend to Stack (Add on Top) ---
        stack.prepend(card);
    });
}
showCards();

function updateStack() {
    const cards = document.querySelectorAll(".stack .card");

    for (let i = 0; i < 3; i++) {
        card.style.zIndex = 3 - i;
        card.style.transform = `translateY(${i * 10}px) scale(${1 - i * 0.02})`
        card.style.opacity = `${1 - i * 0.02}`;
    }
}

upBtn.addEventListener("click", function () {
    const lastChild = stack.lastElementChild
    if (lastChild) {
        stack.insertBefore(lastChild, stack.firstElementChild);
        // update
        updateStack();
    }
});

downBtn.addEventListener("click", function () {
    const firstChild = stack.firstElementChild;
    if (firstChild) {
        stack.appendChild(firstChild);
        // update
        updateStack();
    }
});