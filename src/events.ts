import { renderApp } from "./render.js";
import { addGuest } from "./guests.js";

export function showFormError(message: string): void {
    const formError = document.querySelector("#form-error");

    if (formError) {
        formError.textContent = message;
    }
}

export function initilizeFormEvents(): void {

    const form = document.querySelector<HTMLFormElement>("#guestbook-form");
    const nameInput = document.querySelector<HTMLInputElement>("#name");
    const messageInput = document.querySelector<HTMLTextAreaElement>("#message");

    const formError = document.querySelector("#form-error");
    const formMessageLength = document.createElement("p");
    formMessageLength.classList.add("message-length");
    const formNameLength = document.createElement("p");
    formNameLength.classList.add("form-error");
    
    if (nameInput) {    
        nameInput.addEventListener("input", () => {
        showFormError("");
        if (formError) {
            formError.append(formMessageLength);
            formError.append(formNameLength);
        }
        
        if (messageInput) {
            const writtenMessageLength = messageInput.value.length;
            formMessageLength.textContent = (`${writtenMessageLength} / 400`);
        }
        
        const writtenNameLength = nameInput.value.length;
        if (writtenNameLength <= 50 ) {
            nameInput.disabled = false;
            formNameLength.textContent = "";
        }
        else {
            nameInput.disabled = true;
            formNameLength.textContent = "Name can be max 50 characters";
        }
        });
    }

    if (messageInput) {    
        messageInput.addEventListener("input", () => {

        showFormError("");
        if (formError) {
            formError.append(formMessageLength);
            formError.append(formNameLength);
        }
        if (nameInput) {
            if (nameInput.disabled) {
                formNameLength.textContent = "Name can be max 50 characters";
            }
        }
        const writtenMessageLength = messageInput.value.length;
        formMessageLength.textContent = (`${writtenMessageLength} / 400`);
        if (writtenMessageLength < 400 ) {
            messageInput.disabled = false;
        }
        else {
            messageInput.disabled = true;
        }
        });
    }

    if (form && nameInput && messageInput) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();

            // Tar bort tidigare meddelanden
            showFormError("");
            formNameLength.textContent = "";

            // Läser in från formuläret
            const name = nameInput.value.trim();
            const message = messageInput.value.trim();

            if (name === "") {
                showFormError("Name cant be empty!");
                nameInput.disabled = false;
                nameInput.value = "";
                return
            }

            if (message === "") {
                showFormError("The message cant be empty!");
                messageInput.disabled = false;
                messageInput.value = "";
                return
            }

            const guest = addGuest(name, message);
            messageInput.disabled = false;
            nameInput.disabled = false;
            nameInput.value = "";
            messageInput.value = "";
            renderApp();
        })
    }
}