// اسم حسابك في GitHub في مكان واحد فقط في المشروع
const USERNAME = "M7md-3947";

const GITHUB_API_BASE = "https://api.github.com";
const CONTACT_ENDPOINT = "https://jsonplaceholder.typicode.com/posts";

/**
 * دالة مساعدة لفحص استجابة GitHub وإرجاع رسالة الخطأ المناسبة
 */
async function fetchGitHub(endpoint) {
    const response = await fetch(`${GITHUB_API_BASE}${endpoint}`);

    if (!response.ok) {
        const remaining = response.headers.get("x-ratelimit-remaining");

        if (response.status === 404) {
            throw new Error("الحساب مو موجود، تأكد من اسم المستخدم المكتوب في الكود.");
        }

        if ((response.status === 403 || response.status === 429) && remaining === "0") {
            throw new Error("وصلت للحد المسموح من الطلبات، جرّب بعد شوي.");
        }

        throw new Error("تعذّر جلب البيانات، تأكد من الإنترنت وجرّب مرة ثانية.");
    }

    return response.json();
}

/**
 * جلب بيانات الحساب الشخصي من GitHub
 */
export async function getGitHubProfile() {
    try {
        return await fetchGitHub(`/users/${USERNAME}`);
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error("تعذّر جلب البيانات، تأكد من الإنترنت وجرّب مرة ثانية.");
        }
        throw error;
    }
}

/**
 * جلب مستودعات GitHub مرتبة بالأحدث (حتى 100 مستودع)
 */
export async function getGitHubRepos() {
    try {
        return await fetchGitHub(`/users/${USERNAME}/repos?sort=updated&per_page=100`);
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error("تعذّر جلب البيانات، تأكد من الإنترنت وجرّب مرة ثانية.");
        }
        throw error;
    }
}

/**
 * إرسال نموذج التواصل بصيغة JSON عبر POST
 */
export async function sendContactMessage(payload) {
    const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        throw new Error("فشل الإرسال");
    }

    return response.json();
}
