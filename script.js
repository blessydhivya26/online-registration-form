const form = document.getElementById("jobForm");
const steps = document.querySelectorAll(".form-step");
const progress = document.getElementById("progress");
let currentStep = 0;

// Restore saved data
window.onload = () => {
  const savedData = JSON.parse(localStorage.getItem("formData"));
  if (savedData) {
    Object.keys(savedData).forEach(id => {
      const input = document.getElementById(id);
      if (input) input.value = savedData[id];
    });
  }
  updateStep();
};

// Move between steps
document.getElementById("next1").onclick = () => validateStep1();
document.getElementById("next2").onclick = () => validateStep2();
document.getElementById("prev2").onclick = () => changeStep(-1);
document.getElementById("prev3").onclick = () => changeStep(-1);

function changeStep(n) {
  steps[currentStep].classList.remove("active");
  currentStep += n;
  updateStep();
}

function updateStep() {
  steps[currentStep].classList.add("active");
  progress.textContent = `Step ${currentStep + 1} of 3`;
}

// Input focus and blur events
document.querySelectorAll("input, select").forEach(el => {
  el.addEventListener("focus", () => el.style.borderColor = "#0632A1");
  el.addEventListener("blur", e => {
    el.style.borderColor = "#ccc";
    validateField(e.target);
  });
  el.addEventListener("input", saveData);
  el.addEventListener("change", saveData);
});

// File change event (preview)
const resumeInput = document.getElementById("resume");
const filePreview = document.getElementById("filePreview");
resumeInput.addEventListener("change", () => {
  const file = resumeInput.files[0];
  if (file) filePreview.textContent = `Selected: ${file.name}`;
  saveData();
});

// Save data to localStorage
function saveData() {
  const formData = {};
  document.querySelectorAll("input, select").forEach(input => {
    formData[input.id] = input.type === "file" ? input.value : input.value;
  });
  localStorage.setItem("formData", JSON.stringify(formData));
}

// Validation
function validateField(el) {
  const error = el.nextElementSibling;
  error.textContent = "";

  if (el.id === "email" && !el.value.includes("@")) error.textContent = "Invalid email.";
  if (el.id === "phone" && !/^\d{10}$/.test(el.value)) error.textContent = "Phone must be 10 digits.";
  if (el.id === "resume" && el.files[0] && el.files[0].type !== "application/pdf") error.textContent = "Upload a PDF only.";
  if (el.id === "agree" && !el.checked) error.textContent = "You must agree.";
  return !error.textContent;
}

function validateStep1() {
  const fields = ["name", "email", "phone"];
  const valid = fields.every(id => validateField(document.getElementById(id)));
  if (valid) changeStep(1);
}

function validateStep2() {
  const fields = ["position", "salary", "resume"];
  const valid = fields.every(id => validateField(document.getElementById(id)));
  if (valid) changeStep(1);
}

// Submit handler
form.addEventListener("submit", e => {
  e.preventDefault();
  const agree = document.getElementById("agree");
  const radios = document.querySelectorAll("input[name='workMode']");
  const selectedRadio = Array.from(radios).some(r => r.checked);

  if (!selectedRadio) alert("Please select a work mode!");
  else if (!agree.checked) alert("Please agree to the terms!");
  else {
    alert("Form submitted successfully!");
    localStorage.removeItem("formData");
    form.reset();
    currentStep = 0;
    updateStep();
  }
});
