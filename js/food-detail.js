const apiKey = account2;
const meal = getFromLocal('selected');
console.log(meal);
const mealImg = document.querySelector('.meal-top .meal-img');
const mealTitle = document.querySelector('.meal-title');
const ingredients = document.querySelector('div.ingredients');
const ingredientsList = document.querySelector('.ingredients-list');
const instructions = document.querySelector('p.detail');
const summary = document.querySelector('.summary blockquote');
const extraInfoTable = document.querySelector('.extra-info table');
const footer = document.querySelector('.footer');
mealImg.style.background = `#e7e7e7 url(${meal.image}) center`;
mealImg.style.backgroundSize = 'cover';
mealTitle.innerHTML = `<p>${meal.title}</p>`;
ingredientsList.innerHTML = ingHTML();
function ingHTML() {
    let html = '';
    meal.extendedIngredients.forEach(ingredient => {
        html += `<figure class="ing-fig">
        <div  class="ing-img" style="background-color:#e7e7e7;background-image:url(https://spoonacular.com/cdn/ingredients_500x500/${ingredient.image});background-size:cover;background-position:center;"></div> <p>${ingredient.original.replace('-', ' & ')}</p>
     </figure>`;
    })
    return html;
}
instructions.innerHTML = insHTML();
function insHTML() {
    let html = '';
    meal.analyzedInstructions[0].steps.forEach(step => {
       html += `<br/><strong style="font-size:1.3rem">Step ${step.number}:</strong> ${step.step}`;
    })
    return html;
}
summary.innerHTML = meal.summary;
Array.from(document.querySelectorAll('.summary a')).forEach(link => link.setAttribute('target', '_blank'));
function extraHTML(){
    let html = '';
    return html += `<tr><th>Author</th><td>${meal.author ? meal.author : '-'}</td></tr>
    <tr><th>Cooking Minutes</th><td>${meal.coockingMinutes ? coockingMinutes : '-'}</td></tr>
    <tr><th>Price</th><td>${meal.pricePerServing ? meal.pricePerServing : '-'}</td></tr>
    <tr><th>source</th><td><a href=${meal.sourceUrl} target="_blank">${meal.sourceName}</a></td></tr>
    <tr><th>weight watcher smart points</th><td>${meal.weightWatcherSmartPoints}</td></tr>
    <tr><th>health score</th><td>${meal.healthScore ? meal.healthScore : '-'}</td></tr>`
}
extraInfoTable.innerHTML = extraHTML();
footer.innerHTML = `<a href=${meal.spoonacularSourceUrl} class="spoonacular" target="_blank">spoonacular</a>
<a href=${meal.sourceUrl} class="source" target="_blank">source</a>
<a href="sign-up.html" class="sign-up">Sign-Up/In</a>
<blockquote>&copy; 2023 made by Biniyam and Abdulselam.</blockquote>`



















// searchBtn.onclick = searchFor;
// searchField.onkeyup = e => e.keyCode == 13 ? searchFor() : setForLocal('searchKey', searchField.value);
// function searchFor() {
//     if(searchField.value) {
//         setForLocal('searchState', 'on')
//         location.href = 'search.html';
//     }
// }
console.log(meal);



