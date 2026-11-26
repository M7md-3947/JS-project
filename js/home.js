import { getGitHubProfile } from "./api.js";
import { createProfileCard } from "./render.js";

const statusEl = document.querySelector("#profile-status");
const containerEl = document.querySelector("#github-profile-container");

async function loadProfile() {
    statusEl.textContent = "جاري التحميل...";
    statusEl.className = "status-message";

    try {
        const profile = await getGitHubProfile();
        const card = createProfileCard(profile);
        containerEl.replaceChildren(card);
        statusEl.textContent = "";
    } catch (error) {
        containerEl.replaceChildren();
        statusEl.textContent = error.message;
        statusEl.className = "status-message status-error";
    }
}

loadProfile();
