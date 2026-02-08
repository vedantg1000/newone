const data = {

show1: [

{
title: "Episode 1",
link: "https://drive.google.com/file/d/1D2v0mvKWDKHM1YrDw0Q8MdTYgn3-Gl14/view?usp=drive_link"
},

{
title: "Episode 2",
link: "https://drive.google.com/file/d/1lpcJPu_Uhgi8YF0DPeFhINg6456ey63o/view?usp=drive_link"
},

{
title: "Episode 3",
link: "https://drive.google.com/file/d/1s7QKuIverm2iFnHlQUEmsp8d9JGXyJRv/view?usp=drive_link"
}

],

show2: [

{
title: "Episode 1",
link: "https://drive.google.com/file/d/1zFUImnhGo9FQ4vHgpdyJ0XF5mTgKUOc5/view?usp=sharing"
},

{
title: "Episode 2",
link: "https://drive.google.com/file/d/1Aw6q1S0QbYWju6f9hEDuTyGuMKgQp-Ch/view?usp=drive_link"
}

]

};


function openShow(show)
{
localStorage.setItem("show", show);

window.location.href = "episodes.html";
}


if(window.location.pathname.includes("episodes.html"))
{

const show = localStorage.getItem("show");

const container = document.getElementById("episodes-container");

data[show].forEach(ep =>
{

const div = document.createElement("div");

div.className = "episode";

div.innerText = ep.title;

div.onclick = () =>
{

const id = ep.link.split("/d/")[1].split("/")[0];

localStorage.setItem("videoId", id);

window.location.href = "player.html";

};

container.appendChild(div);

});

}
