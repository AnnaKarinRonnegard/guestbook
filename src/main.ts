import { addGuest } from "./guests.js";
import { renderApp } from "./render.js";

/****DATA****/
export interface GuestAndMessage {
    id: string,
    name: string,
    message: string,
    createdAt: string
}

addGuest("Anna","Karin")
renderApp();

