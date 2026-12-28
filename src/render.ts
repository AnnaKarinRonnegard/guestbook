import { getGuestAndMessages } from "./guests.js";
import type { GuestAndMessage } from "./main.js";

export function createMessage(guest: GuestAndMessage): HTMLLIElement {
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
    createdAt.dateTime = formattedDate;
    createdAt.textContent = formattedDate;

    guestCard.append(header, content, author, createdAt);

    const message = document.createElement("p");
    message.classList.add("entry-message");
    message.textContent = guest.message;

    guestCard.append(message);

    return guestCard;
}

//Skriver ut korten
export function renderGuests(guestList: GuestAndMessage[]): void {
    const guestListElement = document.querySelector("#entry-list");
  
    const emptyState = document.querySelector<HTMLElement>("#empty-state");

    if (guestListElement && emptyState) {
    
    guestListElement.replaceChildren();
    const noOfGuest = guestList.length;
    if (noOfGuest !== 0) {
        emptyState.hidden =  true;
    }

    guestList.forEach((guest) => {
        const guestCard = createMessage(guest);
        guestListElement.append(guestCard);
    })
}
}

export function renderApp() {
    renderGuests(getGuestAndMessages());
}

