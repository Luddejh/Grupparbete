let body = document.body;
let activitesHTML = document.querySelector(".activites");
let nameTag = document.createElement("p");
let activityOne = document.createElement("p");
let activityTwo = document.createElement("p");
let prisePerPerson = document.createElement("p");
let vacancies = document.createElement("p");

let sport = document.createElement("p");

let activites = [
  {
    id: 1,
    name: "Sport",
    activityOne: "PingPong",
    activityTwo: "Biljard",
    prisePerPerson: 50,
    vacancies: 10,
  },
  {
    id: 2,
    name: "E-sport",
    activityOne: "PS5",
    activityTwo: "Xbox",
    prisePerPerson: 50,
    vacancies: 50,
  },
  {
    name: "Äventyr",
    id: 3,
    activityOne: "JumpYard",
    activityTwo: "skräckhus",
    prisePerPerson: 50,
    vacancies: 100,
  },
];

nameTag.innerHTML += ` ${activites[0].name} `;
activityOne.innerHTML += ` ${activites[0].activityOne} `;
activityTwo.innerHTML += ` ${activites[0].activityTwo} `;
vacancies.innerHTML += ` ${activites[1].prisePerPerson} `;
vacancies.innerHTML += ` ${activites[0].vacancies} `;

nameTag.innerHTML += ` ${activites[1].name} `;
activityOne.innerHTML += `${activites[1].activityOne} `;
activityTwo.innerHTML += `${activites[1].activityTwo} `;
vacancies.innerHTML += ` ${activites[1].prisePerPerson} `;
vacancies.innerHTML += ` ${activites[1].vacancies} `;

nameTag.innerHTML += ` ${activites[2].activityOne} `;
activityOne.innerHTML += ` ${activites[2].activityTwo} `;
activityTwo.innerHTML += ` ${activites[2].prisePerPerson} `;
vacancies.innerHTML += ` ${activites[2].vacancies} `;

console.log(activites[0].activityOne);

activitesHTML.appendChild(nameTag);
activitesHTML.appendChild(activityOne);
activitesHTML.appendChild(activityTwo);
activitesHTML.appendChild(vacancies);
