// DAY 01 — STUDENT PROFILE STUDIO
// Practise: const/let, strings, numbers, booleans, functions, events and DOM updates.

// 1. Constants hold values that this program does not reassign.
const form = document.querySelector("#profile-form");
const resetButton = document.querySelector("#reset-button");
const copyButton = document.querySelector("#copy-button");
const themeButton = document.querySelector("#theme-button");

// 2. Select the elements that display the profile.
const output = {
  avatar: document.querySelector("#avatar"),
  name: document.querySelector("#preview-name"),
  location: document.querySelector("#preview-location"),
  degree: document.querySelector("#preview-degree"),
  university: document.querySelector("#preview-university"),
  goal: document.querySelector("#preview-goal"),
  language: document.querySelector("#preview-language"),
  availability: document.querySelector("#preview-availability"),
  availabilityDot: document.querySelector("#availability-dot"),
  year: document.querySelector("#preview-year")
};

const feedback = document.querySelector("#form-feedback");
const copyFeedback = document.querySelector("#copy-feedback");
const profileCard = document.querySelector("#profile-card");

// 3. Read form values and return one profile object.
// A function keeps this logic reusable and easy to test.
function getProfileData() {
  const name = document.querySelector("#fullName").value.trim();
  const age = Number(document.querySelector("#age").value);
  const city = document.querySelector("#city").value.trim();
  const degree = document.querySelector("#degree").value.trim() || "Not specified";
  const university = document.querySelector("#university").value.trim() || "Not specified";
  const goal = document.querySelector("#goal").value.trim() || "Exploring";
  const language = document.querySelector("#language").value;
  const isAvailable = document.querySelector("#availability").value === "true";

  return { name, age, city, degree, university, goal, language, isAvailable };
}

// 4. Convert a full name into initials for the avatar.
function getInitials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "??";
  return words.slice(0, 2).map(word => word[0].toUpperCase()).join("");
}

// 5. Validate required values before updating the profile.
function isValidProfile(profile) {
  if (!profile.name || !profile.city) {
    feedback.textContent = "Please enter both your name and city.";
    return false;
  }

  if (!Number.isInteger(profile.age) || profile.age < 1 || profile.age > 120) {
    feedback.textContent = "Please enter a valid age between 1 and 120.";
    return false;
  }

  return true;
}

// 6. Render the profile data into the page.
function renderProfile(profile) {
  output.avatar.textContent = getInitials(profile.name);
  output.name.textContent = profile.name;
  output.location.textContent = `⌖ ${profile.city}, India`;
  output.degree.textContent = profile.degree;
  output.university.textContent = profile.university;
  output.goal.textContent = profile.goal;
  output.language.textContent = profile.language;
  output.availability.textContent = profile.isAvailable
    ? "Open to opportunities"
    : "Not available right now";
  output.availabilityDot.classList.toggle("offline", !profile.isAvailable);
  output.year.textContent = new Date().getFullYear();

  feedback.textContent = "Profile updated successfully. Your changes are live.";
}

// 7. Update the preview as the user types or changes a field.
form.addEventListener("input", () => {
  const profile = getProfileData();

  // Do not render invalid/incomplete data.
  if (isValidProfile(profile)) {
    renderProfile(profile);
  }
});

// 8. Handle the Generate Profile form submission.
form.addEventListener("submit", event => {
  event.preventDefault(); // Stop the browser from refreshing the page.
  const profile = getProfileData();

  if (isValidProfile(profile)) {
    renderProfile(profile);
    feedback.textContent = "✓ Profile generated. Nice work!";
  }
});

// 9. Reset the form to its original example values.
resetButton.addEventListener("click", () => {
  form.reset();
  renderProfile(getProfileData());
  feedback.textContent = "Form reset to the starter profile.";
  copyFeedback.textContent = "";
});

// 10. Create a plain-text version and copy it to the clipboard.
function createProfileText(profile) {
  return [
    "STUDENT PROFILE",
    "------------------------------",
    `Name: ${profile.name}`,
    `Age: ${profile.age}`,
    `Age next year: ${profile.age + 1}`,
    `City: ${profile.city}`,
    `Degree: ${profile.degree}`,
    `University: ${profile.university}`,
    `Learning goal: ${profile.goal}`,
    `Favourite language: ${profile.language}`,
    `Open to opportunities: ${profile.isAvailable ? "Yes" : "No"}`
  ].join("\n");
}

copyButton.addEventListener("click", async () => {
  const profile = getProfileData();

  if (!isValidProfile(profile)) return;

  const text = createProfileText(profile);

  try {
    await navigator.clipboard.writeText(text);
    copyFeedback.textContent = "✓ Profile text copied to clipboard.";
  } catch (error) {
    // Clipboard access can be blocked on some browser/file setups.
    copyFeedback.textContent = "Clipboard unavailable here. You can copy the profile from the preview manually.";
  }
});

// 11. Toggle between dark and light profile-card themes.
themeButton.addEventListener("click", () => {
  profileCard.classList.toggle("light");
});

// Initial render when the page loads.
renderProfile(getProfileData());
