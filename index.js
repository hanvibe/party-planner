const API =
  "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2506-ftb-et-web-ft/events";

const state = {

    parties: [],
    selectedParty: null,

};

async function getParties() {

    try {
        const response = await fetch(API);
        const result = await response.json();

        state.parties = result.data;

        render();
    }   catch (error) {
        console.error(error);
    }

}

async function getParty(id) {

    try {
        const response = await fetch(API + "/" + id);
        const result = await response.json();

        state.selectedParty = result.data;

        render();
    }   catch (error) {
        console.error(error);
    }

}

function PartyList() {

    const section = document.createElement("section");

    const heading = document.createElement("h2");
    heading.textContent = "Upcoming Parties";

    section.append(heading);

    for (let party of state.parties) {
        const button = document.createElement("button");

        button.textContent = party.name;

        button.addEventListener("click", function () {
            getParty(party.id);
    });

    section.append(button);

  }

  return section;

}

function PartyDetails() {

    const section = document.createElement("section");

    const heading = document.createElement("h2");
    heading.textContent = "Party Details";

    section.append(heading);

    if (state.selectedParty === null) {
        const message = document.createElement("p");
        message.textContent = "Please select a party.";
        section.append(message);

        return section;
    }

    section.innerHTML += `
        <h3>${state.selectedParty.name} #${state.selectedParty.id}</h3>

        <p>${state.selectedParty.date}</p>

        <p><strong>${state.selectedParty.location}</strong></p>

        <p>${state.selectedParty.description}</p>
    `;

    return section;

}

function render() {

    const app = document.querySelector("#app");

    app.innerHTML = `
        <h1>Party Planner</h1>

        <main id="main"></main>
    `;

    const main = document.querySelector("#main");

    main.append(PartyList());
    main.append(PartyDetails());
    
}

getParties();