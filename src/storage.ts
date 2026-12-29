
import type { GuestAndMessage } from "./types.js";
import { guestMessages } from "./guests.js";
import { showFormError } from "./events.js";

//Används för lagring av gästboken i localStorage
const STORAGE_KEY = "guestbook";


// Hantering av sparade uppgifter
export function saveGuestbook(): boolean {
    try {
        const guestsJson = JSON.stringify(guestMessages);
        localStorage.setItem(STORAGE_KEY, guestsJson);
        return true;
    } catch (error) {
        console.log("Could not save tasks:", error);
        return false;
    }
}


export function loadGuestbook(): GuestAndMessage[] {
    try {
        const savedGuests = localStorage.getItem(STORAGE_KEY);
        if (savedGuests === null) {
            return [];
        }
        const parsedGuests: unknown = JSON.parse(savedGuests);
        if (!Array.isArray(parsedGuests)) {
            throw new Error("The saved guestbook is not an array!");
        }
        return parsedGuests;        
    } catch (error) {
        console.log("Could not load the guestbook: ", error);
        showFormError("Could not load the saved guestsbook");
        return [];
    }
}