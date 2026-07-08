const input = document.getElementById("usernameInput");
const btn = document.getElementById("searchBtn");

const loading = document.getElementById("loading");
const battleloading = document.getElementById("battleloading");
const errorDiv = document.getElementById("error");
const card = document.getElementById("profileCard");

btn.addEventListener("click", () => {
    const username = input.value.trim();
    if (!username) return;

    getUser(username);
});

async function getUser(username) {
    try {
        errorDiv.innerHTML = "";
        card.innerHTML = "";
        loading.style.display = "block";

        const res = await fetch(`https://api.github.com/users/${username}`);

        if (!res.ok) {
            throw new Error("User Not Found");
        }

        const data = await res.json();

        loading.style.display = "none";

        renderUser(data);
        getRepos(data.repos_url);

    } catch (err) {
        loading.style.display = "none";
        errorDiv.innerHTML = `<p style="color:red;">${err.message}</p>`;
    }
}

function renderUser(user){
    card.innerHTML=`<img src="${user.avatar_url}" width="120" />
        <h2>${user.name || "No Name"}</h2>
        <p>${user.bio || "No Bio"}</p>
        <p>Joined: ${formatDate(user.created_at)}</p>
        <a href="${user.html_url}" target="_blank">GitHub Profile</a>
        <div id="repoList"></div>
    `;
}

async function getRepos(url) {
    const res = await fetch(url);
    const repos = await res.json();

    const sorted = repos
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 5);

    const repoDiv = document.getElementById("repoList");

    repoDiv.innerHTML = `
    <h3>Latest Repositories</h3>
    ${sorted.map(repo => `
        <div class="repo">
            <a href="${repo.html_url}" target="_blank">${repo.name}</a>
            <p>⭐ ${repo.stargazers_count}</p>
        </div>
    `).join("")}
`;
}

function formatDate(isoDate) {
    const date = new Date(isoDate);

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}


// -----battle .js
const battleBtn = document.getElementById("battleBtn");
battleBtn.addEventListener("click", () => {

    const user1 = document.getElementById("user1").value.trim();
    const user2 = document.getElementById("user2").value.trim();

    if(!user1 || !user2){
        alert("Enter both usernames");
        return;
    }

    battle(user1,user2);

});
async function battle(username1, username2){
    battleloading.style.display = "block";
    try{

        const [user1Response,user2Response] = await Promise.all([

            fetch(`https://api.github.com/users/${username1}`),

            fetch(`https://api.github.com/users/${username2}`)

        ]);

        if(!user1Response.ok || !user2Response.ok){

            throw new Error("User not found");

        }

        const [user1,user2] = await Promise.all([

            user1Response.json(),

            user2Response.json()

        ]);

        const [repo1Response,repo2Response] = await Promise.all([

            fetch(user1.repos_url),

            fetch(user2.repos_url)

        ]);

        const [repos1,repos2] = await Promise.all([

            repo1Response.json(),

            repo2Response.json()

        ]);

        const stars1 = calculateStars(repos1);
        const stars2 = calculateStars(repos2);
        
        renderBattle(user1,user2,stars1,stars2);
        battleloading.style.display = "none";

    }

    catch(error){
        battleloading.style.display = "none";
        alert(error.message);

    }

}

function calculateStars(repos){

    return repos.reduce((total,repo)=>{

        return total + repo.stargazers_count;

    },0);

}

function renderBattle(user1,user2,stars1,stars2){

    const result=document.getElementById("battleResult");

    let winner1=stars1>=stars2;

    result.innerHTML=`
    <div class="battle-card ${winner1 ? "winner":"loser"}">
        <img src="${user1.avatar_url}" width="100">
        <h2>${user1.login}</h2
        <p>Total Stars : ${stars1}</p>
        <h3>${winner1 ? "🏆 Winner":"❌ Loser"}</h3>

    </div>
    <div class="battle-card ${!winner1 ? "winner":"loser"}">
        <img src="${user2.avatar_url}" width="100">
        <h2>${user2.login}</h2>
        <p>Total Stars : ${stars2}</p>
        <h3>${!winner1 ? "🏆 Winner":"❌ Loser"}</h3>
    </div>

    `;

}