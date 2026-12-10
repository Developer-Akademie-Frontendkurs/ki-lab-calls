/* ==========================================================================
   Schönröst – JavaScript für alle Seiten
   Wird im <head> mit "defer" geladen, läuft also erst, wenn das HTML
   vollständig eingelesen ist.
   ========================================================================== */

/* --- Warenkorb-Zähler ----------------------------------------------------
   Kein echter Shop: Wir zählen nur, wie oft "In den Warenkorb" geklickt
   wurde. Der Wert liegt im localStorage des Browsers und bleibt dadurch
   auch beim Wechsel zwischen den Seiten erhalten. */

const CART_STORAGE_KEY = "schoenroest-cart-count";

function getCartCount() {
	return Number(localStorage.getItem(CART_STORAGE_KEY)) || 0;
}

function renderCartCount() {
	const count = getCartCount();
	document.querySelectorAll("[data-cart-count]").forEach((element) => {
		element.textContent = count;
	});
}

function addToCart(button) {
	localStorage.setItem(CART_STORAGE_KEY, getCartCount() + 1);
	renderCartCount();
	showAddedFeedback(button);
}

// Zeigt kurz "Hinzugefügt" auf dem Button an und setzt danach den Text zurück.
function showAddedFeedback(button) {
	const originalText = button.textContent;
	button.textContent = "Hinzugefügt";
	button.disabled = true;
	setTimeout(() => {
		button.textContent = originalText;
		button.disabled = false;
	}, 1500);
}

function initCart() {
	renderCartCount();
	document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
		button.addEventListener("click", () => addToCart(button));
	});
}

/* --- Newsletter-Formular -------------------------------------------------
   Pflichtfelder (E-Mail, Datenschutz-Haken) prüft der Browser selbst über
   das Attribut "required". Das submit-Event kommt also nur bei gültigen
   Eingaben an. Statt die Seite neu zu laden, zeigen wir eine Bestätigung.
   Hier könnte später z. B. ein n8n-Webhook angesprochen werden. */

function handleNewsletterSubmit(event) {
	event.preventDefault();
	const form = event.target;
	const email = form.elements.email.value;
	const message = form.querySelector("[data-newsletter-message]");

	message.textContent = `Danke! Wir haben ${email} für den Newsletter vorgemerkt.`;
	form.reset();
}

function initNewsletter() {
	document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
		form.addEventListener("submit", handleNewsletterSubmit);
	});
}

/* --- Start --------------------------------------------------------------- */
initCart();
initNewsletter();
