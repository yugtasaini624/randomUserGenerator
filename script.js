const userImg = document.getElementById('user-img');
const userName = document.getElementById('user-name');
const userUsername = document.getElementById('user-username');
const userEmail = document.getElementById('user-email');
const userLocation = document.getElementById('user-location');
const userPhone = document.getElementById('user-phone');
const generateBtn = document.getElementById('generate-btn');

async function fetchUser() {
  try {
    const res = await fetch('https://randomuser.me/api/');
    const data = await res.json();
    const user = data.results[0];

    userImg.src = user.picture.large;
    userName.textContent = `${user.name.title} ${user.name.first} ${user.name.last}`;
    userUsername.textContent = `Username: ${user.login.username}`;
    userEmail.textContent = `Email: ${user.email}`;
    userLocation.textContent = `Location: ${user.location.city}, ${user.location.country}`;
    userPhone.textContent = `Phone: ${user.phone}`;
  } catch (err) {
    console.error('Error fetching user:', err);
  }
}

fetchUser();

generateBtn.addEventListener('click', fetchUser);
