// Week 3 - Add JavaScript | Deeksha Portfolio
"use strict";

/* ===== Feature 1: Dark / Light mode button ===== */
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const isLight = theme === "light";
  themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
  themeBtn.setAttribute("aria-pressed", String(isLight));
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("theme") || "dark";
} catch (err) { /* storage blocked */ }
applyTheme(savedTheme);

themeBtn.addEventListener("click", function () {
  const current = root.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  applyTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (err) {}
});

/* ===== Feature 2: Contact form check ===== */
const form = document.getElementById("contact-form");
const statusMsg = document.getElementById("form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function checkName(value) {
  return value.trim().length < 2
    ? "Please enter your name." : "";
}
function checkEmail(value) {
  const email = value.trim();
  if (email === "") return "Email is required.";
  if (!emailPattern.test(email)) {
    return "Enter a valid email like name@example.com.";
  }
  return "";
}
function checkMessage(value) {
  return value.trim().length < 10
    ? "Message must be at least 10 characters." : "";
}

const rules = {
  name: checkName, email: checkEmail, message: checkMessage
};

function showError(field, text) {
  const box = document.getElementById(field);
  document.getElementById(field + "-error").textContent = text;
  box.classList.toggle("invalid", text !== "");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();      // stop page reload
  let allValid = true;
  for (const field in rules) {
    const value = document.getElementById(field).value;
    const text = rules[field](value);
    showError(field, text);
    if (text !== "") allValid = false;
  }
  if (allValid) {
    const who = document.getElementById("name").value.trim();
    statusMsg.textContent =
      "Thank you, " + who + "! Your message is ready to send.";
    form.reset();
  } else {
    statusMsg.textContent = "";
  }
});

form.addEventListener("input", function (event) {
  if (rules[event.target.id]) showError(event.target.id, "");
});

/* ===== Feature 3: Back to top button ===== */
const topBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  topBtn.classList.toggle("show", window.scrollY > 300);
});
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
