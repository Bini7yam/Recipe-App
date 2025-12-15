if(!currentUser) {location.href = 'home.html'};
const userData = getFromLocal(currentUser);
const userInfo = getFromLocal('usersList').find(user => user.name == currentUser)
const helloUser = document.querySelector('span.user');
const userName = document.querySelector('p.name span.right');
const userEmail = document.querySelector('p.email span.right');
const history = document.querySelector('ul.history');
const saved = document.querySelector('.display-bottom');
const removeAccount = document.querySelector('a.remove-account');
const clearBtn = document.querySelector('.clear-history');
userName.innerHTML = userInfo.name;
userEmail.innerHTML = userInfo.email;
helloUser.innerHTML = currentUser;
userData.history.length ? 0 : clearBtn.innerHTML = 'No history';
userData.history.forEach(search => {
    history.innerHTML += `<li>${search.name.replace(search.name[0], search.name[0].toUpperCase())}<span class="date">${search.time}<img src="icons/mini-delete.svg" alt="remove" data-name="${search.name}" data-time="${search.time}" /></span></li>`
})

saved.innerHTML = `<div class="saved-icon"><div class="img"></div> Saved</div>`
userData.saved.forEach(meal => {
    saved.innerHTML += `<div class="sample-foods food-1 ">
    <div class="img" style="background:url(${meal.image});background-size:cover;background-position:center">
    <span class="delete-meal"><img src="icons/delete.svg" alt="delete" title="Remove" data-id=${meal.id} /></span>
    </div>
    <div class="sample-foods-detail">
        <div class="title">${meal.title}</div>
        <div class="sample-foods-minor-detail">
            <div class="tag">${meal.diets[0]?meal.diets[0]:' - '}</div>
            <div class="price">Price: ${meal.pricePerServing}</div>
            <div class="time">Prep: ${meal.readyInMinutes?meal.readyInMinutes:'-'}min</div>
        </div>
        <button class="show" data-id=${meal.id} onclick="showRecipe(${meal.id})">show</button>
        </div>       
    </div>
</div>`
})
function showRecipe(id){
    let mealObj = getFromLocal(id.toString());
    setForLocal('selected', mealObj);
    location.href = "food-detail.html";
}

signUp.onclick = e => {
    setForLocal('currentUser','');
    location.href = 'home.html'
}
removeAccount.onclick =  e => {
    localStorage.removeItem(currentUser);
    usersList = getFromLocal('usersList');
    usersList = usersList.filter(user => user.name != currentUser);
	setForLocal('usersList', usersList);
    setForLocal('currentUser', '');
    location.href = 'home.html';
}
const removeBtns = Array.from(document.querySelectorAll('.delete-meal img'));
removeBtns.forEach(btn => {
    btn.onclick = e => {
        removeSaved(currentUser, e.target.dataset.id);
        document.querySelector(`.sample-foods:has(img[data-id|="${e.target.dataset.id}"])`).style.display = 'none';
        
    };
})
const deleteHistoryBtns = Array.from(document.querySelectorAll('span.date img'));
deleteHistoryBtns.forEach(btn => {
    btn.onclick = e => {
        let selected = e.target.dataset;
        removeSearchHistory(currentUser, selected.name, selected.time);
        e.target.parentElement.parentElement.style.display = 'none';
        if(!getFromLocal(currentUser).history.length) {
            clearBtn.innerHTML = 'No history';
            console.log('perfect')
        }else{console.log('something is off...')}
    }
})

clearBtn.onclick = e => {
    clearHistory(currentUser);
    clearBtn.innerHTML = 'No history';
    Array.from(document.querySelectorAll('ul.history li')).forEach(li => li.style.display = 'none');
}