import { getGuestAndMessages, removeGuest } from "./guests.js";
import type { GuestAndMessage } from "./types.js";

function createMessage(guest: GuestAndMessage): HTMLLIElement {
    const guestCard = document.createElement("li");

    guestCard.classList.add("entry");
    guestCard.dataset.taskId = guest.id;

    const header = document.createElement("div");
    header.classList.add("entry-header");

    
    const content = document.createElement("div");

    const author = document.createElement("h3");
    author.classList.add("entry-author");
    author.textContent = guest.name;
    
    const createdAt = document.createElement("time");
    createdAt.classList.add("entry-date");

    const formattedDate = new Date(guest.createdAt).toLocaleDateString("sv-SE");
    const formattedTime = new Date(guest.createdAt).toLocaleTimeString();
    createdAt.dateTime = formattedDate;
    createdAt.textContent = `Created ${formattedDate} at ${formattedTime}`;

    guestCard.append(header, content, author, createdAt);

    const message = document.createElement("p");
    message.classList.add("entry-message");
    message.textContent = guest.message;

    guestCard.append(message);

    // Skapa Delete button
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.classList.add("button", "button-danger");

    deleteButton.addEventListener("click", () => {
        removeGuest(guest.id);
        renderApp();
    });

    guestCard.append(deleteButton);

    return guestCard;
}

//Skriver ut i gästboken
function renderGuests(guestList: GuestAndMessage[]): void {
    const guestListElement = document.querySelector("#entry-list");
    const noOfGuestsText = document.querySelector("#entry-count");
    const emptyState = document.querySelector<HTMLElement>("#empty-state");

    if (guestListElement && emptyState && noOfGuestsText) {
    
        guestListElement.replaceChildren();
        const noOfGuests = guestList.length;
        if (noOfGuests !== 0) {emptyState.hidden =  true;}
        else { emptyState.hidden = false; }

        noOfGuestsText.textContent = String(noOfGuests);

        guestList.forEach((guest) => {
            const guestCard = createMessage(guest);
            guestListElement.append(guestCard);
        })
    }
}

export function renderApp() {
    renderGuests(getGuestAndMessages());
}