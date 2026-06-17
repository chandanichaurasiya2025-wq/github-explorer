function toggleMode() {

    document.body.classList.toggle("dark");

}

async function getUserData() {

    let username =
        document.getElementById("username").value;

    if(username == "") {

        alert("Please Enter Username");
        return;
    }

    document.getElementById("loader").style.display =
        "block";

    let response =
        await fetch(
            "https://api.github.com/users/" + username
        );

    if(response.status == 404) {

        document.getElementById("userInfo").innerHTML =
            "<h2>User Not Found</h2>";

        document.getElementById("repoList").innerHTML = "";

        document.getElementById("loader").style.display =
            "none";

        return;
    }

    let user =
        await response.json();

    document.getElementById("userInfo").innerHTML =

        `<img src="${user.avatar_url}" width="120">

        <h2>${user.name || user.login}</h2>

        <p>${user.bio || "No Bio Available"}</p>

        <p>Followers : ${user.followers}</p>

        <p>Following : ${user.following}</p>

        <p>Repositories : ${user.public_repos}</p>`;



    let repoResponse =
        await fetch(
            "https://api.github.com/users/" +
            username +
            "/repos"
        );

    let repos =
        await repoResponse.json();

    let output = "<h2>Repositories</h2>";

    for(let i = 0; i < repos.length; i++) {

        output +=

        `<div class="repo">

            <h3>${repos[i].name}</h3>

            <p>
            ${repos[i].description || "No Description"}
            </p>

            <p>
            ⭐ ${repos[i].stargazers_count}
            </p>

        </div>`;
    }

    document.getElementById("repoList").innerHTML =
        output;

    document.getElementById("loader").style.display =
        "none";
}

function filterRepo() {

    let text =
        document.getElementById("repoSearch")
        .value
        .toLowerCase();

    let repos =
        document.getElementsByClassName("repo");

    for(let i = 0; i < repos.length; i++) {

        let name =
            repos[i]
            .getElementsByTagName("h3")[0]
            .innerText
            .toLowerCase();

        if(name.includes(text)) {

            repos[i].style.display = "block";
        }
        else {

            repos[i].style.display = "none";
        }
    }
}