console.log("JavaScript Connected Successfully");

/* =========================
   1. DARK MODE TOGGLE
========================= */

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", toggleDarkMode);

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  // Save mode in localStorage
  localStorage.setItem(
    "darkMode",
    document.body.classList.contains("dark-mode")
  );
}

// Load saved mode
window.addEventListener("load", () => {
  const savedMode = localStorage.getItem("darkMode");

  if (savedMode === "true") {
    document.body.classList.add("dark-mode");
  }
});


/* =========================
   2. CHANGE ABOUT TEXT
========================= */

const changeTextBtn =
  document.getElementById("changeTextBtn");

changeTextBtn.addEventListener("click", () => {
  document.getElementById("aboutText").innerText =
    "I love creating interactive websites using JavaScript!";
});


/* =========================
   3. IMAGE SLIDER
========================= */

const images = [
  "images/project1.jpg",
  "images/project2.jpg",
  "images/project3.jpg"
];

let currentImage = 0;

const sliderImage =
  document.getElementById("sliderImage");

document.getElementById("nextBtn")
  .addEventListener("click", () => {

    currentImage++;

    if (currentImage >= images.length) {
      currentImage = 0;
    }

    sliderImage.src = images[currentImage];
  });

document.getElementById("prevBtn")
  .addEventListener("click", () => {

    currentImage--;

    if (currentImage < 0) {
      currentImage = images.length - 1;
    }

    sliderImage.src = images[currentImage];
  });


/* =========================
   4. TO-DO LIST
========================= */

const addTaskBtn =
  document.getElementById("addTaskBtn");

addTaskBtn.addEventListener("click", addTask);

function addTask() {

  const taskInput =
    document.getElementById("taskInput");

  const taskText = taskInput.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    ${taskText}
    <button class="deleteBtn">Delete</button>
  `;

  document.getElementById("taskList")
    .appendChild(li);

  taskInput.value = "";

  // Delete task
  li.querySelector(".deleteBtn")
    .addEventListener("click", () => {
      li.remove();
    });
}


/* =========================
   5. FORM VALIDATION
========================= */

const contactForm =
  document.getElementById("contactForm");

contactForm.addEventListener(
  "submit",
  validateForm
);

function validateForm(event) {

  event.preventDefault();

  const name =
    document.getElementById("name").value.trim();

  const email =
    document.getElementById("email").value.trim();

  const message =
    document.getElementById("message").value.trim();

  const formMessage =
    document.getElementById("formMessage");

  // Name validation
  if (name === "") {
    showError("Name is required");
    return;
  }

  // Email validation
  if (!email.includes("@")) {
    showError("Please enter a valid email");
    return;
  }

  // Message validation
  if (message.length < 10) {
    showError(
      "Message must be at least 10 characters"
    );
    return;
  }

  // Success
  showSuccess("Message sent successfully!");

  contactForm.reset();
}


/* =========================
   6. REUSABLE FUNCTIONS
========================= */

function showError(message) {

  const formMessage =
    document.getElementById("formMessage");

  formMessage.style.color = "red";
  formMessage.innerText = message;
}

function showSuccess(message) {

  const formMessage =
    document.getElementById("formMessage");

  formMessage.style.color = "green";
  formMessage.innerText = message;
}










