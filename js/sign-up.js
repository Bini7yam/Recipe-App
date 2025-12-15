const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');
const signUpInput = document.querySelector('.sign-up-container button');
const signInInput = document.querySelector('.sign-in-container button');
const signUpName = document.querySelector('.sign-up-container input.Name');
const signUpEmail = document.querySelector('.sign-up-container input.Email');
const signUpPassword = document.querySelector('.sign-up-container input.Password');
const signInEmail = document.querySelector('.sign-in-container input.Email');
const signInPassword = document.querySelector('.sign-in-container input.Password');
const signUpForm = document.querySelector('.sign-up-container form');
const nameTaken = document.querySelector('h3.name-taken');
const accountTaken = document.querySelector('h3.account-taken');
const invalid = document.querySelector('h3.invalid');
const warnings = [nameTaken, accountTaken, invalid];
const homeIcon = document.querySelector('.home-icon');

signUpInput.addEventListener('click', function(e){
	warnings.forEach(warning => warning.style.display = 'none');
	const userData = { name: signUpName.value, email: signUpEmail.value, password: signUpPassword.value};
	const usersNameList = getFromLocal('usersList').map(f => f.name);
	const usersEmailList = getFromLocal('usersList').map(f => f.email);
	if(Object.values(userData).every(f => f) && signUpEmail.checkValidity()){
		e.preventDefault();
		if(usersNameList.includes(userData.name)) {
			nameTaken.style.display = 'block';
		}
		else if(usersEmailList.includes(userData.email)) {
			accountTaken.style.display = 'block';
		}
		else {
			setForLocal('usersList', getFromLocal('usersList').concat(userData));
			setForLocal('currentUser', userData.name);
			setForLocal(userData.name, {history: [], saved: []})
			window.history.back();
		}
	}
})

signInInput.addEventListener('click', function(e){
	warnings.forEach(warning => warning.style.display= 'none');
	const input = { email: signInEmail.value, password: signInPassword.value};
	const usersList = getFromLocal('usersList');
	if(signInEmail.checkValidity() && signInPassword.checkValidity()){
		e.preventDefault();
		if(usersList.some(f => f.email == input.email && f.password == input.password)){
			userData = getFromLocal('usersList').find(f => f.email == input.email);
			setForLocal('currentUser', userData.name);
			window.history.back();
		}else{
			invalid.style.display = 'block';
		}
	}
})

signUpButton.addEventListener('click', () => {
	container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
	container.classList.remove("right-panel-active");
});

function getFromLocal(key){
	return JSON.parse(localStorage.getItem(key));
}
function setForLocal(str, obj){
	localStorage.setItem(str, JSON.stringify(obj));
}
homeIcon.onclick = e => history.back();