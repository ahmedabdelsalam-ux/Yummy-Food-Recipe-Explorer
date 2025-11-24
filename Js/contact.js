let openNav = document.getElementById("open");
let closeNav = document.getElementById("close");
let sitNav = document.getElementById("sitNav");
let links = document.getElementById("links");
let data = document.getElementById("data");
let search = document.getElementById("search");
let categories = document.getElementById("categories");
let area = document.getElementById("area");
let contact = document.getElementById('contact');
let ingredients = document.getElementById("ingredients");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const ageInput = document.getElementById("age");
const passwordInput = document.getElementById("password");
const repasswordInput = document.getElementById("repassword");
const submitBtn = document.getElementById("submit");
const alart = document.querySelectorAll("alert");

openNav.addEventListener("click", function () {
  sitNav.style.left = 0;
  openNav.classList.replace("d-block", "d-none");
  closeNav.classList.replace("d-none", "d-block");
  links.style.transform = "translateY(0)";
  links.style.opacity = "1";
  links.style.transitionDelay = ".2s";
});
closeNav.addEventListener("click", function () {
  sitNav.style.left = "-228px";
  openNav.classList.replace("d-none", "d-block");
  closeNav.classList.replace("d-block", "d-none");
  links.style.transform = "translateY(20px)";
  links.style.opacity = "0";
  links.style.transition = ".3s";
});

search.addEventListener("click", function Gotosearch() {
  window.open("search.html", "_self");
});

categories.addEventListener("click", function GotoCategories() {
  window.open("category.html", "_self");
});
area.addEventListener("click", function GotoArea() {
  window.open("area.html", "_self");
});

ingredients.addEventListener("click", function GotoIngredients() {
  window.open("Ingredients.html", "_self");
});
contact.addEventListener('click' ,function GotoContact() {
  window.open('contact.html' , '_self');
  
});



const validations = {
  nameRegex: /^[a-zA-Z\s]+$/,
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phoneRegex: /^[0-9]{10,15}$/,
  ageRegex: /^[1-9][0-9]?$|^100$/,
  passwordRegex: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
};

function isvalid() {
  let alertMessage = repasswordInput.nextElementSibling;

  if (passwordInput.value === repasswordInput.value) {
    repasswordInput.classList.add("is-valid");
    repasswordInput.classList.remove("is-invalid");
    alertMessage.classList.add("d-none");
    alertMessage.classList.remove("d-block");
  } else {
    repasswordInput.classList.add("is-invalid");
    repasswordInput.classList.remove("is-valid");
    alertMessage.classList.add("d-block");
    alertMessage.classList.remove("d-none");
  }

  enableSubmit();
}

function contactInputsValid(regex, inputs) {
  let alertMessage = inputs.nextElementSibling;

  if (regex.test(inputs.value.trim())) {
    inputs.classList.add("is-valid");
    inputs.classList.remove("is-invalid");
    alertMessage.classList.add("d-none");
    alertMessage.classList.remove("d-block");
  } else {
    inputs.classList.add("is-invalid");
    inputs.classList.remove("is-valid");
    alertMessage.classList.add("d-block");
    alertMessage.classList.remove("d-none");
  }

  enableSubmit();
}

function enableSubmit() {
  if (
    nameInput.classList.contains("is-valid") &&
    emailInput.classList.contains("is-valid") &&
    phoneInput.classList.contains("is-valid") &&
    ageInput.classList.contains("is-valid") &&
    passwordInput.classList.contains("is-valid") &&
    repasswordInput.classList.contains("is-valid")
  ) {
    submitBtn.removeAttribute("disabled");
  } else {
    submitBtn.setAttribute("disabled", true);
  }
}
