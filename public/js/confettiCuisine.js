"use strict";

// Validation rules for each field on the Questions form
const validators = {
  firstName: (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "First name is required.";
    }
    if (!/^[A-Za-z]{2,20}$/.test(trimmed)) {
      return "First name must contain only 2 to 20 uppercase or lowercase letters.";
    }
    return "";
  },

  lastName: (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Last name is required.";
    }
    if (!/^[A-Za-z]{2,20}$/.test(trimmed)) {
      return "Last name must contain only 2 to 20 uppercase or lowercase letters.";
    }
    return "";
  },

  phone: (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Phone number is required.";
    }
    if (!/^[0-9]{10}$/.test(trimmed)) {
      return "Phone number must be 10 digits with no spaces, hyphens, dots, or parentheses.";
    }
    return "";
  },

  // Matches [1+ chars] [@] [2+ letters/numbers] [.] [3 chars]
  email: (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Email address is required.";
    }
    if (!/^[^@\s]+@[A-Za-z0-9]{2,}\.[A-Za-z0-9]{3}$/.test(trimmed)) {
      return "Enter a valid email like me@me.com or someone@gmail.com (1+ chars before @, 2+ letters/numbers after @, a dot, and 3 characters).";
    }
    return "";
  },

  streetAddress: (value) => {
    if (!value.trim()) {
      return "Street address is required.";
    }
    return "";
  },

  city: (value) => {
    if (!value.trim()) {
      return "City is required.";
    }
    return "";
  },

  state: (value) => {
    if (!value) {
      return "State is required.";
    }
    if (!/^[A-Z]{2}$/.test(value)) {
      return "State must be 2 capital letters (for example: OH, IN, KY, NY).";
    }
    return "";
  },

  comments: (value) => {
    if (!value.trim()) {
      return "Comments are required.";
    }
    if (value.length > 100) {
      return "Comments cannot exceed 100 characters.";
    }
    return "";
  }
};

// Updates field styling and error text for a single input
function validateField(inputEl) {
  const errorEl = document.getElementById(`${inputEl.id}-error`);
  const validateFn = validators[inputEl.id];

  if (!validateFn || !errorEl) {
    return true;
  }

  const message = validateFn(inputEl.value);
  errorEl.textContent = message;

  if (message) {
    inputEl.classList.remove("field-valid");
    inputEl.classList.add("field-invalid");
    return false;
  }

  inputEl.classList.remove("field-invalid");
  inputEl.classList.add("field-valid");
  return true;
}

// Updates the live character count under the comments box
function updateCommentsCounter(commentsEl) {
  const counterEl = document.getElementById("comments-counter");
  if (counterEl) {
    counterEl.textContent = `${commentsEl.value.length} / 100 characters`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("questions-form");
  if (!form) {
    return;
  }

  const fieldIds = Object.keys(validators);
  const successAlert = document.getElementById("success-alert");
  const commentsEl = document.getElementById("comments");

  if (commentsEl) {
    updateCommentsCounter(commentsEl);
  }

  fieldIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) {
      return;
    }

    el.addEventListener("input", () => {
      if (successAlert) {
        successAlert.style.display = "none";
      }
      if (id === "comments") {
        updateCommentsCounter(el);
      }
      validateField(el);
    });

    el.addEventListener("blur", () => {
      validateField(el);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isFormValid = true;
    let firstInvalid = null;

    fieldIds.forEach((id) => {
      const el = document.getElementById(id);
      const valid = validateField(el);
      if (!valid) {
        isFormValid = false;
        if (!firstInvalid) {
          firstInvalid = el;
        }
      }
    });

    if (!isFormValid) {
      if (successAlert) {
        successAlert.style.display = "none";
      }
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    if (successAlert) {
      successAlert.style.display = "block";
      successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    alert("form submitted successfully");

    form.reset();
    if (commentsEl) {
      updateCommentsCounter(commentsEl);
    }
    fieldIds.forEach((id) => {
      const el = document.getElementById(id);
      const errorEl = document.getElementById(`${id}-error`);
      if (el) {
        el.classList.remove("field-valid", "field-invalid");
      }
      if (errorEl) {
        errorEl.textContent = "";
      }
    });
  });
});