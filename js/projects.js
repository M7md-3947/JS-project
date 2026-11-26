import { getGitHubRepos } from "./api.js";
import { createRepoCard } from "./render.js";

// اكتب هنا أسماء المستودعات المميزة التي تريد عرضها (أو اتركها فاضية لعرض أحدث 5)
const FEATURED = [];

const statusEl = document.querySelector("#repos-status");
const gridEl = document.querySelector("#github-repos-grid");

async function loadRepos() {
    statusEl.textContent = "جاري التحميل...";
    statusEl.className = "status-message";

    try {
        const allRepos = await getGitHubRepos();

        // استبعاد المستودعات المنسوخة (fork)
        const originalRepos = allRepos.filter((repo) => !repo.fork);

        if (originalRepos.length === 0) {
            gridEl.replaceChildren();
            statusEl.textContent = "ما فيه مستودعات";
            return;
        }

        // اختيار المستودعات المميزة باستخدام includes
        const featuredRepos = originalRepos.filter((repo) =>
            FEATURED.includes(repo.name)
        );

        // إذا المصفوفة فاضية أو ما طابق ولا اسم، نعرض أحدث 5 مستودعات
        const reposToDisplay =
            featuredRepos.length > 0 ? featuredRepos : originalRepos.slice(0, 5);

        const cards = reposToDisplay.map((repo) => createRepoCard(repo));
        gridEl.replaceChildren(...cards);
        statusEl.textContent = "";
    } catch (error) {
        gridEl.replaceChildren();
        statusEl.textContent = error.message;
        statusEl.className = "status-message status-error";
    }
}

loadRepos();
