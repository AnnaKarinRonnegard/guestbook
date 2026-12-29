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
    const formMessageText = document.createElement("p");
    formMessageText.classList.add("message-length");
    const formNameText = document.createElement("p");
    formNameText.classList.add("form-error");
    
    function appendInputCheckText() {
        if (formError) {
            formError.append(formMessageText);
            formError.append(formNameText);
        }
    }

    if (nameInput) {    
        nameInput.addEventListener("input", () => {
        showFormError("");
        appendInputCheckText();
        
        if (messageInput) {
            const writtenMessageLength = messageInput.value.length;
            formMessageText.textContent = (`${writtenMessageLength} / 400`);
        }
        
        const writtenNameLength = nameInput.value.length;
        if (writtenNameLength <= 50 ) {
            nameInput.disabled = false;
            formNameText.textContent = "";
        }
        else {
            nameInput.disabled = true;
            formNameText.textContent = "Name can be max 50 characters";
        }
        });
    }

    if (messageInput) {    
        messageInput.addEventListener("input", () => {

        showFormError("");
        appendInputCheckText();

        if (nameInput) {
            if (nameInput.disabled) {
                formNameText.textContent = "Name can be max 50 characters";
            }
        }
        const writtenMessageLength = messageInput.value.length;
        formMessageText.textContent = (`${writtenMessageLength} / 400`);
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

            // Tar bort tidigare meddelande
            showFormError("");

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