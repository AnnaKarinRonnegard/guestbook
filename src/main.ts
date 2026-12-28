import { addGuest } from "./guests.js";
import { renderApp } from "./render.js";

/****DATA****/
export interface GuestAndMessage {
    id: string,
    name: string,
    message: string,
    createdAt: string
}

addGuest("Anna","Karin");
addGuest("Anna2","Karin2");
addGuest("Anna3","Karin3");
renderApp();

