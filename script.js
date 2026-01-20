const authModal = document.querySelector('.auth-modal');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const loginBntModal = document.querySelector('.login-bnt-modal');
const closeBntModal = document.querySelector('.close-bnt-modal');
const profileBox = document.querySelector('.profile-box');
const avatarCircle = document.querySelector('.avatar-circle');
const alertBox = document.querySelector('.alert-box');

registerLink.addEventListener('click', () => authModal.classList.add('slide'));
loginLink.addEventListener('click', () => authModal.classList.remove('slide'));

loginBntModal.addEventListener('click', () => authModal.classList.add('show'));
closeBntModal.addEventListener('click', () => authModal?.classList.remove('show', 'slide'));

avatarCircle.addEventListener('click', () => profileBox.classList.toggle('show'));

setTimeout(() => alertBox.classList.add('show'), 50);

setTimeout(() => {
    alertBox.classList.remove('show');
    setTimeout(() => alertBox.remove(), 100);
}, 6000);
