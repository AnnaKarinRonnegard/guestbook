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
    formNameText.classList.add("message-length");

    const clearButtondiv = document.createElement("div");

    const clearButton = document.createElement("button");
    clearButton.type = "button";
    clearButton.textContent = "Clear";

    clearButtondiv.append(clearButton);
    
   function appendInput() {
        if (formError) {
            formError.append(formMessageText, formNameText, clearButtondiv);
        }
    }

    clearButton.addEventListener("click", () => {
        if (nameInput && messageInput) {
            showFormError("");
            messageInput.disabled = false;
            nameInput.disabled = false;
            nameInput.value = "";
            messageInput.value = "";
            formMessageText.textContent = (`0 / 400`);
            formNameText.textContent = "";
        }
    });

    if (nameInput) {    
        nameInput.addEventListener("input", () => {

        showFormError("");
        appendInput();
        
        if (messageInput) {
            const writtenMessageLength = messageInput.value.length;
            formMessageText.textContent = (`${writtenMessageLength} / 400`);
        }
        
        const writtenNameLength = nameInput.value.trim().length;
        if (writtenNameLength < 50 ) {
            nameInput.disabled = false;
            formNameText.textContent = "";
        }
        else {
            nameInput.disabled = true;
            formNameText.textContent = "Name have reached max length (50 characters).";
        }
        });
    }

    if (messageInput) {    
        messageInput.addEventListener("input", () => {

        showFormError("");
        appendInput();

        if (nameInput) {
            if (nameInput.disabled) {
                formNameText.textContent = "Name have reached max length (50 characters).";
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
                appendInput();
                nameInput.disabled = false;
                nameInput.value = "";
                return
            }

            if (message === "") {
                showFormError("The message cant be empty!");
                appendInput();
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
        });
    }
}