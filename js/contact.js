import { sendContactMessage } from "./api.js";

const form = document.querySelector("#contact-form");
const statusEl = document.querySelector("#form-status");
const submitBtn = document.querySelector("#submit-btn");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    // التحقق من صحة المدخلات
    if (name.length === 0) {
        statusEl.textContent = "الرجاء كتابة الاسم.";
        statusEl.className = "status-message status-error";
        return;
    }

    if (email.length === 0 || !email.includes("@")) {
        statusEl.textContent = "الرجاء كتابة بريد إلكتروني صحيح.";
        statusEl.className = "status-message status-error";
        return;
    }

    if (message.length < 10) {
        statusEl.textContent = "الرسالة يجب أن تكون 10 أحرف على الأقل.";
        statusEl.className = "status-message status-error";
        return;
    }

    // بدء الإرسال
    statusEl.textContent = "جاري الإرسال...";
    statusEl.className = "status-message";
    submitBtn.disabled = true;

    try {
        await sendContactMessage({ name, email, message });
        statusEl.textContent = `تم إرسال رسالتك بنجاح يا ${name}!`;
        statusEl.className = "status-message status-success";
        form.reset();
    } catch (error) {
        statusEl.textContent = "فشل الإرسال، تأكد من الإنترنت وجرّب مرة ثانية.";
        statusEl.className = "status-message status-error";
    } finally {
        submitBtn.disabled = false;
    }
});
