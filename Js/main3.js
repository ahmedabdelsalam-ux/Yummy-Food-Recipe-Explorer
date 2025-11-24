let openNav = document.getElementById("open");
let closeNav = document.getElementById("close");
let sitNav = document.getElementById("sitNav");
let links = document.getElementById("links");
let data = document.getElementById('data');
let search = document.getElementById('search');
let categories = document.getElementById('categories');
let area = document.getElementById('area');
let contact = document.getElementById('contact');
let ingredients = document.getElementById('ingredients');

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

search.addEventListener('click', function () {
  window.open('search.html', '_self');
});
categories.addEventListener('click', function () {
  window.open('category.html', '_self');
});
area.addEventListener('click' ,function GotoArea() {
  window.open('area.html' , '_self');
  
});
ingredients.addEventListener('click' ,function GotoIngredients() {
  window.open('Ingredients.html' , '_self');
  
});
contact.addEventListener('click' ,function GotoContact() {
  window.open('contact.html' , '_self');
  
});

async function showMeals() {
   document.getElementById('loding').classList.replace('d-none', 'd-flex')
  let res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
  let mealsData = await res.json();
  displayCategories(mealsData.categories);
  
   document.getElementById('loding').classList.replace('d-flex', 'd-none')
}

function displayCategories(categoriesList) {
  let cartona = '';
  for (let i = 0; i < categoriesList.length; i++) {
    cartona += `
      <div class="pointer carde col-lg-3 col-md-6 category-card" onclick="showMealsByCategory('${categoriesList[i].strCategory}')">
        <div class="position-relative">
          <img class="w-100" src="${categoriesList[i].strCategoryThumb}" alt="..." />
          <div class="content text-center flex-column justify-content-center p-3">
            <h3>${categoriesList[i].strCategory}</h3>
            <p>${categoriesList[i].strCategoryDescription.split(" ", 20).join(" ")}</p>
          </div>
        </div>
      </div>
    `;
  }
  data.innerHTML = cartona;


}

async function showMealsByCategory(category) {
   document.getElementById('loding').classList.replace('d-none', 'd-flex')
  let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
  let mealsData = await res.json();

  let cartona = '';
  for (let i = 0; i < mealsData.meals.length; i++) {
    cartona += `
      <div class="pointer carde col-lg-3 col-md-6" onclick="gotoDetails('${mealsData.meals[i].idMeal}')">
        <div class="position-relative">
          <img class="w-100" src="${mealsData.meals[i].strMealThumb}" alt="" />
          <div class="content p-3">
            <h3>${mealsData.meals[i].strMeal}</h3>
          </div>
        </div>
      </div>
    `;
  }
  data.innerHTML = cartona;

   document.getElementById('loding').classList.replace('d-flex', 'd-none')
}

showMeals();


function gotoDetails(mealId) {
  localStorage.setItem("mealId", mealId);
  window.open('details.html', '_self'); 
};

