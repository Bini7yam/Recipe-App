const resultSection = document.querySelector('section.result');
const apiKey = account1;
const leftArrow = document.querySelector('.left-arrow');
const rightArrow = document.querySelector('.right-arrow');
const amount = 12;
let saveBtns = [];
const skeletonMeal = `<div class="meal-card skeleton meal-20">
<div class="img"><img src="images/pexels-flo-dahm-541216.jpg" alt=""></div>
<div class="detail"><span class="meal-title"><!-- food title --></span> <div class="meal-price"><!-- <span class="price">Price :</span><span class="price-value">12$</span> --></div> <a href="#" class="show">show</a></div>
</div>`;

getFromLocal('lastSearch') ? offset = getFromLocal('lastSearch').offset : 0;
if(getFromLocal('searchState') == 'on' ) {
    setForLocal('searchState', 'off');
    offset = 0;
    showResults(offset);
}else{
    recipes = getFromLocal('lastSearch').results;
    totalResults = getFromLocal('lastSearch').totalResults;
    console.log(recipes.length);
    if(recipes.length){
        html = createCards(recipes);
        display(appendPagination(html));
        save();
    }else{
        resultSection.innerHTML = `<h1 class="error">No results were found previously</h1>`
    }
}
function urlSpoonacular(key, amount, from) {
    return `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&query=${key}&number=${amount}&offset=${from}&addRecipeInformation=true&fillIngredients=true`
}
function getSearchValue() {
    return getFromLocal('searchKey');
}
async function searchApi(apiLink) {
    try {
    response = await fetch(apiLink);
    responseJson = await response.json();
    console.log(responseJson);
    setForLocal('lastSearch', responseJson)
    totalResults = responseJson.totalResults;
    return responseJson;
    } catch(err) {
        return err;
    }
}
function createCards(recipes) {
    let html = '';
    recipes.forEach(recipe => {
        setForLocal(recipe.id.toString(), recipe);
        html += `<div class="meal-card meal-20">
        <div class="img"><img src=${recipe.image} alt=""></div>
        <div class="detail"><span class="meal-title">${recipe.title}${currentUser ? `<input type="checkbox" class="save" data-id=${recipe.id.toString()} ${currentUser ? checkForSave(recipe.id, currentUser) ? 'checked' : '' : ''}/>` : ''}</span><div class="meal-price"><span class="price">Source <strong>:</strong></span><span class="price-value">${recipe.sourceName}</span></div><a data-id=${recipe.id} onclick='goDetail(${recipe.id})' class="show">show</a></div>
    </div>`; console.log(recipe)})
    return html
}
async function showResults(offset) {
    searchValue = getSearchValue();
    link = urlSpoonacular(searchValue, amount, offset);
    recipes = await searchApi(link);
        resultSection.innerHTML = recipes.results ? recipes.results.length ? appendPagination(createCards(recipes.results)) : `<h1 class="error">Sorry no results were found...</h>` :`<h1 class="error">${recipes.message}...</h1>`;
        save();
        recipes.results ? setForLocal('lastSearch', recipes) : 0;
        if(currentUser && !offset){
            addSearchHistory(currentUser, getFromLocal('searchKey'));
        }
    }
function appendPagination(recipes){
    pageNumber = (offset / amount) + 1;
    pages = Math.min(Math.ceil(totalResults/amount), 900/amount + 1);
    return recipes + `<div class="pagination" data-max="Total: ${pages}">
    <a ${pageNumber != 1 ? 'href="#"':''} class="left-arrow" onclick="prevPage()" style="filter:${pageNumber == 1 ?'invert(0.7)':'invert(0)'};"><img src="icons/double-arrow-left-icon.png"/></a>
    <input type=number class="page-number" onkeyup="goToPage()" value=${pageNumber} max=${pages} oninput="validity.valid||(value = '')"/>
    <a ${pageNumber == pages ? '' : 'href="#"'} onclick="nextPage()" class="right-arrow" style="filter:${pageNumber == pages ? 'invert(0.7)' : 'invert(0)'};"><img src="icons/double-arrow-right-icon.png"/></a>
    <h3 class="first-page">you are in the first page</h3>
    <h3 class="last-page">you are in the last page</h3>
    <h3 class="only-page">this is the only page</h3>
</div>`;

}
function goToPage(){
   const input = document.querySelector('input.page-number');
   input.onkeyup = e => {
       if(e.keyCode == 13 && input.value){
           resultSection.innerHTML = skeletonMeal.repeat(6);
           offset = (input.value - 1) * amount;
           showResults(offset);
           scrollTo(0,0);
       }
   }
}
function nextPage(){
    if(totalResults > (offset + amount) && offset < 900){
        resultSection.innerHTML = skeletonMeal.repeat(12);
        offset += amount;
        showResults(offset);
    }else{
        totalResults > 12 ? document.querySelector('h3.last-page').style.display = 'block' : document.querySelector('.only-page').style.display = 'block';
    }
}
function prevPage(e) {
    if(offset){
        resultSection.innerHTML = skeletonMeal.repeat(12);
        offset -= amount;
        showResults(offset);
    }else{
        totalResults > 12 ? document.querySelector('h3.first-page').style.display = 'block' : document.querySelector('.only-page').style.display = 'block';
    }
}
function display(html){
    resultSection.innerHTML = html;
}
function goDetail(id){
    mealObj = getFromLocal(id.toString());
    setForLocal('selected',mealObj);
    location.href = 'food-detail.html';
}
function save(){
    saveBtns = Array.from(document.querySelectorAll('.save'));
    if(!currentUser){
        saveBtns.forEach(f => f.style.display = 'none');
    }else{
        saveBtns.forEach(btn => {
            btn.onclick = e => {
                btn.checked ? addSaved(currentUser, btn.dataset.id) : removeSaved(currentUser, btn.dataset.id);
            }
        })
    }
}