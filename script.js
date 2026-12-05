let body = document.body;
let activitesHTML = document.querySelector(".activites");
let nameTag = document.createElement("p");
let activityOne = document.createElement("p");
let activityTwo = document.createElement("p");
let prisePerPerson = document.createElement("p");
let vacancies = document.createElement("p");
let Esport = document.querySelector("#sport");

Esport.addEventListener("change", generateCategarios);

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

console.log(activites[0].activityOne);

activitesHTML.appendChild(nameTag);
activitesHTML.appendChild(activityOne);
activitesHTML.appendChild(activityTwo);
activitesHTML.appendChild(vacancies);
activitesHTML.appendChild(prisePerPerson);

function generateCategarios() {
  if (event.target.value == "Sport") {
    generateSport();
  } else if (event.target.value == "E-sport") {
    generateEsport();
  } else if (event.target.value == "Äventyr") {
    generatAdventure();
  } else if (event.target.value == "Alla kategorier") {
    allCategories();
  }
}

function generateSport() {
  nameTag.innerHTML = ` ${activites[0].name} `;
  activityOne.innerHTML = ` Sport 1 ${activites[0].activityOne} `;
  activityTwo.innerHTML = ` Sport 2 ${activites[0].activityTwo} `;
  prisePerPerson.innerHTML = `Pris: ${activites[1].prisePerPerson} `;
  vacancies.innerHTML = ` Platser ${activites[0].vacancies} `;
}

function generateAdventure() {
  nameTag.innerHTML = ` ${activites[2].activityOne} `;
  activityOne.innerHTML = ` ${activites[2].activityTwo} `;
  activityTwo.innerHTML = ` ${activites[2].prisePerPerson} `;
  vacancies.innerHTML = ` ${activites[2].vacancies} `;
}

function generateEsport() {
  nameTag.innerHTML = ` ${activites[1].name} `;
  activityOne.innerHTML = `${activites[1].activityOne} `;
  activityTwo.innerHTML = `${activites[1].activityTwo} `;
  vacancies.innerHTML = ` ${activites[1].prisePerPerson} `;
  vacancies.innerHTML = ` ${activites[1].vacancies} `;
}

function allCategories() {
  nameTag.innerHTML = ` ${activites.name} `;
  activityOne.innerHTML = `${activites.activityOne} `;
  activityTwo.innerHTML = `${activites.activityTwo} `;
  vacancies.innerHTML = ` ${activites.prisePerPerson} `;
  vacancies.innerHTML = ` ${activites.vacancies} `;
}
