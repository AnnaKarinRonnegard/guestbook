import type { GuestAndMessage } from "./main";

export const guestMessages: GuestAndMessage[] = [];

export function getGuestAndMessages(): GuestAndMessage[] {
    return guestMessages;
}
 
export function addGuest(name: string, message: string): void {
    const guestMessage: GuestAndMessage = { id: crypto.randomUUID(), name, message, createdAt: new Date().toString() };
    guestMessages.push(guestMessage);
}

export function removeGuest(id: string) {
    const index = guestMessages.findIndex((guest) => guest.id === id)
    if (index === -1) {
        console.log("No guest found!")
        return
    }
    const guestToRemove = guestMessages[index].name;
    guestMessages.splice(index, 1);
    console.log(`Task removed: ${guestToRemove}`);
}