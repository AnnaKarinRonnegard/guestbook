import type { GuestAndMessage } from "./types.js";
import { saveGuestbook, loadGuestbook } from "./storage.js";
import { showFormError } from "./events.js";

export const guestMessages: GuestAndMessage[] = [];

export function getGuestAndMessages(): GuestAndMessage[] {
    return guestMessages;
}
 
export function addGuest(name: string, message: string): void {
    const guestMessage: GuestAndMessage = { id: crypto.randomUUID(), name, message, createdAt: new Date().toString() };
    guestMessages.push(guestMessage);
    saveGuestbook();
}

export function removeGuest(id: string) {
    const index = guestMessages.findIndex((guest) => guest.id === id)
    if (index === -1) {
        console.log("No guest found!")
        return
    }
    guestMessages.splice(index, 1);
    saveGuestbook()
}

export function initilizeGuestbook() {
    guestMessages.push(...loadGuestbook());
}