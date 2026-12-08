// Change these two if the school's contact details change
const SCHOOL_WHATSAPP = "919818821973";
const SCHOOL_EMAIL = "tinywingsplayschool@gmail.com";

// Mobile menu
const menu = document.querySelector(".menu");
menu.addEventListener("click", () => {
  const open = document.getElementById("nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});

// Class finder (programs page)
document.getElementById("ageForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const dob = new Date(document.getElementById("dob").value);
  const now = new Date();
  let months = (now.getFullYear() - dob.getFullYear()) * 12 + now.getMonth() - dob.getMonth();
  if (now.getDate() < dob.getDate()) months--;
  let text;
  if (months < 0) text = "Please choose a date in the past.";
  else if (months < 30) text = "Our classes start at 2.5 years. We look forward to meeting you soon!";
  else if (months < 36) text = "Suggested class: Pre-Nursery";
  else if (months <= 42) text = "Suggested class: Nursery";
  else if (months < 48) text = "Between Nursery and LKG. Please ask the school which suits your child.";
  else if (months <= 54) text = "Suggested class: LKG";
  else if (months < 60) text = "Between LKG and UKG. Please ask the school which suits your child.";
  else if (months <= 66) text = "Suggested class: UKG";
  else text = "Older than our listed age groups. Please contact the school.";
  document.getElementById("ageResult").textContent = text;
});

// Enquiry form: opens WhatsApp or email with the message filled in
document.getElementById("enquiry")?.addEventListener("submit", e => {
  e.preventDefault();
  const val = id => document.getElementById(id).value.trim();
  const status = document.getElementById("formStatus");
  if (!val("parent")) { status.textContent = "Please enter your name."; return; }
  const text = `Hello Tiny Wings Play School,\nName: ${val("parent")}\nMobile: ${val("phone")}\nClass: ${val("cls")}\nMessage: ${val("msg") || "I would like to know more."}`;
  if (e.submitter && e.submitter.value === "email") {
    window.location.href = `mailto:${SCHOOL_EMAIL}?subject=${encodeURIComponent("Admission enquiry")}&body=${encodeURIComponent(text)}`;
    status.textContent = "Opening your email app. Press send there to deliver your enquiry.";
  } else {
    window.open(`https://wa.me/${SCHOOL_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    status.textContent = "Opening WhatsApp. Press send there to deliver your enquiry.";
  }
});

// Gallery filter and enlarge
const filters = document.querySelectorAll(".filters button");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(b => { b.classList.toggle("on", b === btn); b.setAttribute("aria-pressed", b === btn); });
  document.querySelectorAll(".shot").forEach(s => s.hidden = btn.dataset.f !== "all" && s.dataset.cat !== btn.dataset.f);
}));
const box = document.getElementById("box");
document.querySelectorAll(".zoom").forEach(z => z.addEventListener("click", () => {
  box.querySelector("img").src = z.dataset.src;
  box.querySelector("img").alt = z.dataset.cap;
  box.querySelector("p").textContent = z.dataset.cap;
  box.showModal();
}));
box?.querySelector("button").addEventListener("click", () => box.close());
