const revealItems = document.querySelectorAll(".reveal");
const cartCount = document.querySelector(".cart-count");
const cartButtons = document.querySelectorAll(".add-to-cart, .preorder-button");
const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      return null;
    }
  },
};
let cartItems = Number(storage.get("cartItems") || 0);

if (cartCount) {
  cartCount.textContent = cartItems;
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 45, 240)}ms`;
  observer.observe(item);
});

cartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    storage.set("cartItems", cartItems);

    if (cartCount) {
      cartCount.textContent = cartItems;
    }

    const originalText = button.textContent;
    button.textContent = button.classList.contains("preorder-button") ? "Pre-order geplaatst" : "Toegevoegd";
    button.classList.add("is-added");

    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove("is-added");
    }, 1200);
  });
});

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button");
    button.textContent = "Bericht genoteerd";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = "Verstuur vraag";
      button.disabled = false;
      event.currentTarget.reset();
    }, 1800);
  });
}

const checkoutForm = document.querySelector(".checkout-form");

if (checkoutForm) {
  const checkoutCount = document.querySelector(".checkout-count");
  const checkoutTotal = document.querySelector(".checkout-total");
  const amount = cartItems || 1;

  if (checkoutCount) {
    checkoutCount.textContent = `${amount} item${amount === 1 ? "" : "s"}`;
  }

  if (checkoutTotal) {
    checkoutTotal.textContent = `$${(amount * 39.99).toFixed(2)}`;
  }

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button");
    button.textContent = "Aanvraag opgeslagen";
    button.disabled = true;
  });
}
