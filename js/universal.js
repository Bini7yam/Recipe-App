const account1 = '36a08086d7b84b5f98024f59968aabc6';
const account2 = 'e9ebc120bacf4b95b8daf980e103e82a';
const account3 = 'a72038b3450343b88c6900c7d0055b50';
const key = account3;
const body = document.body;
const element = document.documentElement;
const searchBar = document.querySelector('.search-bar');
const searchField = document.querySelector('#search');
const searchNav = [document.querySelector('.nav-link.search'), document.querySelector('.nav-left .search-icon')];
const navDropdown = document.querySelector('.dropdown-nav');
const home = document.querySelector('a.home');
const navElements = document.querySelector('.nav-left-elements');
const openNavElements = function(){ navElements.style.display = 'flex' ; searchBar.classList.remove('search-show')}
const closeNavElements = function(){ navElements.style.display = 'none'}
const firstMedia = window.matchMedia('(max-width: 850px)')
const searchBtn = document.querySelector('.search-bar img');
const tags = Array.from(document.querySelectorAll('.tag-bar .tag-item'));
let currentUser = getFromLocal('currentUser');
const signUp = document.querySelector('.nav-right .sign-up');
const tagBtn = document.querySelector('.nav-link.tags');
const accountBtn = document.querySelector('.account');
searchNav.forEach(f => f.onclick = e => {
    searchBar.classList.toggle('search-show');
})
searchBar.ontransitionend = e => {
   if(searchBar.classList[1]){
      searchField.focus();
   }
}
searchBar.ontransitionstart = e => {
   if(!searchBar.classList[1]){
      searchBar.blur();
   }else{searchField.select();}
}
searchField.onblur = e => searchBar.classList.remove('search-show');
navDropdown.onmouseover = openNavElements
navDropdown.onmouseout = closeNavElements
home ? home.onclick = e => location.href = 'home.html':0;

function getFromLocal(str){
   return JSON.parse(localStorage.getItem(str));
}
function setForLocal(str, obj){
   localStorage.setItem(str, JSON.stringify(obj));
}

function addSearchHistory(user, search){
      let userInfo = getFromLocal(user);
      obj = { name: search, time: new Date().toLocaleString()}
      userInfo.history.push(obj);
      setForLocal(user,userInfo);
}
function removeSearchHistory(user, search, time){
   let userInfo = getFromLocal(user);
   let index = userInfo.history.find(record => record.name == search && record.time == time);
   userInfo.history.splice(index, 1);
   setForLocal(user, userInfo);
}
function clearHistory(user){
   let userInfo = getFromLocal(user);
   userInfo.history = [];
   setForLocal(user, userInfo);
}
function addSaved(user, id){
   userInfo = getFromLocal(user);
   meal = getFromLocal(id.toString());
   console.log(meal);
   userInfo.saved.push(meal);
   setForLocal(user, userInfo);
}
function removeSaved(user, id){
   let userInfo = getFromLocal(user);
   let meal = getFromLocal(id.toString());
   let saved = userInfo.saved;
   saved = saved.filter(f => f.id != id);
   userInfo.saved = saved;
   setForLocal(user, userInfo);
}
function checkForSave(id, user){
   userInfo = getFromLocal(user);
   return userInfo.saved.some(f => f.id == id);
}

tags.length ? tags.forEach(f => f.onclick = e => {
   setForLocal('searchKey', f.innerHTML);
   setForLocal('searchState', 'on');
   location.href = 'search.html';
}) : 0

if(currentUser){
   accountBtn ? accountBtn.style.display = 'block' : 0;
}
if(signUp){
   signUp.innerHTML = getFromLocal('currentUser') ? 'Log-Out' : 'Sign-Up/In';
   signUp.onclick = e => {
       if(signUp.innerHTML == 'Log-Out'){
           e.preventDefault();
           currentUser = '';
           setForLocal('currentUser', '');
           signUp.innerHTML = 'Sign-Up/In';
           if(location.href == 'account.html') ;
           Array.from(document.querySelectorAll('.save')).forEach(f => f.style.display = 'none');
           accountBtn.style.display = 'none';
       }
   };
}





searchBtn.onclick = activateSearch;
searchField.onkeyup = e => e.keyCode == 13 ? activateSearch() : 0;
function activateSearch() {
    if(searchField.value) {
        setForLocal('searchKey', searchField.value)
        setForLocal('searchState', 'on');
        searchField.blur();
        location.href = 'search.html';
    }
}

tagBtn.onmouseover = e => searchBar.classList.remove('search-show');
