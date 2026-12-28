import type { GuestAndMessage } from "./main";

export const guestMessages: GuestAndMessage[] = [];

export function getGuestAndMessages(): GuestAndMessage[] {
    return guestMessages;
}
 
export function addGuest(name: string, message: string): void {
    const guestMessage: GuestAndMessage = { id: "testId", name, message, createdAt: new Date().toDateString() };
    guestMessages.push(guestMessage);
};