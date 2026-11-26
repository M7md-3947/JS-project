/**
 * بناء بطاقة حساب GitHub لصفحة عنّي
 */
export function createProfileCard(profile) {
    const card = document.createElement("div");
    card.className = "github-card";

    const avatar = document.createElement("img");
    avatar.className = "github-avatar";
    avatar.src = profile.avatar_url;
    avatar.alt = `صورة حساب ${profile.name ?? profile.login}`;
    avatar.width = 96;
    avatar.height = 96;

    const info = document.createElement("div");
    info.className = "github-info";

    const nameHeading = document.createElement("h3");
    nameHeading.textContent = profile.name ?? profile.login;

    const bio = document.createElement("p");
    bio.textContent = profile.bio ?? "لا يوجد نبذة";

    const stats = document.createElement("div");
    stats.className = "github-stats";

    const followers = document.createElement("span");
    followers.textContent = `المتابعون: ${profile.followers}`;

    const reposCount = document.createElement("span");
    reposCount.textContent = `المستودعات العامة: ${profile.public_repos}`;

    stats.append(followers, reposCount);

    const profileLink = document.createElement("a");
    profileLink.className = "github-link";
    profileLink.href = profile.html_url;
    profileLink.target = "_blank";
    profileLink.rel = "noopener noreferrer";
    profileLink.textContent = "زيارة حسابي على GitHub";

    info.append(nameHeading, bio, stats, profileLink);
    card.append(avatar, info);

    return card;
}

/**
 * بناء بطاقة مستودع واحد داخل <article> بنفس كلاس مشاريعي
 */
export function createRepoCard(repo) {
    const article = document.createElement("article");
    article.className = "project-card";

    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.name;
    title.append(link);

    const description = document.createElement("p");
    description.textContent = repo.description ?? "بدون وصف";

    article.append(title, description);

    if (repo.language) {
        const lang = document.createElement("span");
        lang.className = "repo-lang";
        lang.textContent = repo.language;
        article.append(lang);
    }

    return article;
}
