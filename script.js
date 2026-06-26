const searchBtn =
document.getElementById("searchBtn");

const usernameInput =
document.getElementById("username");

const profileCard =
document.getElementById("profileCard");

const statusDiv =
document.getElementById("status");

searchBtn.addEventListener(
"click",
fetchProfile
);

async function fetchProfile(){

const username =
usernameInput.value.trim();

if(username === ""){

statusDiv.innerText =
"Please enter a username.";

return;

}

profileCard.innerHTML = "";

statusDiv.innerText =
"Loading profile...";

try{

const response =
await fetch(
`https://api.github.com/users/${username}`
);

if(!response.ok){

throw new Error(
"User not found"
);

}

const data =
await response.json();

statusDiv.innerText = "";

profileCard.innerHTML =

`
<div class="profile-card">

<img
src="${data.avatar_url}"
alt="Profile">

<h2>${data.name || data.login}</h2>

<p>${data.bio || "No bio available"}</p>

<div class="stats">

<div class="stat">
<h3>${data.public_repos}</h3>
<p>Repositories</p>
</div>

<div class="stat">
<h3>${data.followers}</h3>
<p>Followers</p>
</div>

<div class="stat">
<h3>${data.following}</h3>
<p>Following</p>
</div>

</div>

<a
class="profile-link"
href="${data.html_url}"
target="_blank">

View GitHub Profile

</a>

</div>
`;

}
catch(error){

statusDiv.innerText =
"User not found. Try another username.";

}

}