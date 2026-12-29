import { initilizeFormEvents } from "./events.js";
import { renderApp } from "./render.js";
import { initilizeGuestbook } from "./guests.js";

/****APPLICATION****/

initilizeGuestbook(); // läser in sparad gästbok från localStorage
initilizeFormEvents(); // initierar och aktiverar formuläret
renderApp();