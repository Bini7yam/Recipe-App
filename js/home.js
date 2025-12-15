const body = document.body;
const header = document.querySelector('header');
const nav = document.querySelector('nav');
const homeSection = document.querySelector('.home');
const searchTools = Array.from(document.querySelectorAll('.search-tool'));
const searchBar = document.querySelector('.search-bar');
const searchIcon = document.querySelector('.search-bar img');
const searchInput = document.querySelector('.search-bar input');
const logo = document.querySelector('.logo img');
const ddLinkWrapper = document.querySelector('.dd-link-wrapper');
const ddNav = document.querySelector('.dd-nav');
const ddSticks = Array.from(document.querySelectorAll('.dd-nav span.line'));
const container = document.querySelector('.container');
const topDiv = document.querySelector('.top');
const imgsList = document.querySelector('.imgs-list');
const showHeader = document.querySelector('.show-header');
const signUp = document.querySelector('.nav-item.sign-up');
const account = document.querySelector('.nav-item.account');
const currentUser = getFromLocal('currentUser');
// const navObserver = new IntersectionObserver(entries => {
//     entries.forEach(entry => {
//         if( entry.isIntersecting ) {
//             header.classList.remove('whiteNav');
//             searchBar.style.background = "rgba(255, 255, 255, 0.75)";
//             logo.style.filter = 'invert(1)';
//             ddSticks.forEach(stick => stick.style.background = "white");
//             showHeader.style.display = 'none';
//             showHeader.classList.remove('rotate-btn');
//         } else{
//             header.classList.add('whiteNav');
//             header.classList.add('hideNav')
//             searchBar.style.background = "#eee";
//             logo.style.filter = 'invert(0)';
//             ddSticks.forEach(stick => stick.style.background = "black");
//             showHeader.style.display = 'grid'
//         }
//     })
// })
// showHeader.addEventListener('click', function(){
//     header.classList.toggle('hideNav');
//     showHeader.classList.toggle('rotate-btn')
// })
// navObserver.observe(homeSection)
// let prevScrollLast = prevScrollY = 0;
// function navOnScroll() {
//     if(prevScrollLast < (scrollY - 5 * header.clientHeight)){
//         homeSection.getBoundingClientRect().bottom > 0 ? header.classList.add('hideNav') : 0;
//     }
//     if (scrollY < prevScrollY) {
//         homeSection.getBoundingClientRect().bottom > 0 ? header.classList.remove('hideNav') : 0;
//         prevScrollLast = scrollY;
//     }
//     prevScrollY = scrollY;
// }
// window.addEventListener('scroll', navOnScroll)

// const speed = 10;
// container.style.height = (((imgsList.clientWidth - innerWidth)/speed) + (2 * innerHeight)) + 'px';
// onscroll = e =>  {
//     const translateValue = ((container.getBoundingClientRect().top) + innerHeight) * speed;
//     if(translateValue < 0 && -translateValue < (imgsList.clientWidth - innerWidth)) imgsList.style.translate = `${((container.getBoundingClientRect().top) + innerHeight) * speed}px`;
// }
// const pO = new ResizeObserver((entries) => {
//     entries.forEach(entry => {
//         if(entry.target == container) container.style.height = (((imgsList.clientWidth - innerWidth)/speed) + (2 * innerHeight)) + 'px';
//         console.log(entry)
//     })
// })
// pO.observe(container);

searchIcon.onclick = activateSearch;
searchInput.onkeyup = e => e.keyCode == 13 ? activateSearch() : setForLocal('searchKey', searchInput.value);
setForLocal('searchState', 'off');
function activateSearch() {
    if(searchInput.value){
        setForLocal('searchState', 'on');
        location.href = 'search.html';
    }
}
getFromLocal('usersList') ? 0 : setForLocal('usersList', []);
getFromLocal('currentUser') ? 0 : setForLocal('currentUser', '');
function getFromLocal(str){
    return JSON.parse(localStorage.getItem(str));
 }
 function setForLocal(str, obj){
    localStorage.setItem(str, JSON.stringify(obj));
 }

 function logOut(e) {
    e.preventDefault();
    setForLocal('currentUser', '');
    signUp.innerHTML = 'sign-up/in';
    account.style.display = 'none';
    signUp.removeEventListener('click', logOut);
}
 if(currentUser){
     signUp.innerHTML = 'Log-Out';
     signUp.addEventListener('click', logOut)
 }else{
     signUp.innerHTML = 'sign-up/in';
     account.style.display = 'none';
 }

Array.from(document.querySelectorAll('*')).forEach(f => {
    // f.style.border = '1px solid red';
})








//====================important!!!!!!!!!!!!!!!!!!===============================







/* container.style.height = (imgsList.clientWidth - innerWidth + (2 * innerHeight)) + 'px';
console.log(container.getBoundingClientRect().height)
// console.log(container.getBoundingClientRect().height, container.style.height)
// console.log(topDiv.scrollWidth)
onscroll = e =>  {
    imgsList.style.translate = `${(container.getBoundingClientRect().top) + innerHeight}px`
//     console.log(container.getBoundingClientRect().top + innerHeight);
}
onclick =e => {
    console.log(imgsList.style.translate = `${innerWidth -imgsList.clientWidth}px`)
}
imgsList.style.translate = '-3818px' */