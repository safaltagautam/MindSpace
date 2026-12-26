const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email = "", password = "" }) {
    const errors = {};

    if (!email.trim()) {
        errors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email.trim())) {
        errors.email = "Enter a valid email address";
    }

    if (!password) {
        errors.password = "Password is required";
    }

    return errors;
}

export function validateRegister({
    name = "",
    email = "",
    password = "",
    confirmPassword = "",
    role = "user",
    adminCode = "",
    agree = false,
}) {
    const errors = {};

    if (name.trim().length < 2) {
        errors.name = "Name must be at least 2 characters";
    }

    if (!email.trim()) {
        errors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email.trim())) {
        errors.email = "Enter a valid email address";
    }

    if (password.length < 8) {
        errors.password = "Password must be at least 8 characters";
    } else if (password.length > 72) {
        errors.password = "Password must be at most 72 characters";
    }

    if (confirmPassword !== password) {
        errors.confirmPassword = "Passwords do not match";
    }

    if (role === "admin" && !adminCode.trim()) {
        errors.adminCode = "The admin code is required to create an admin account";
    }

    if (!agree) {
        errors.agree = "You must agree to the Terms and Conditions to sign up";
    }

    return errors;
}

export function validateJournalEntry({ mood, gratitude_note = "", journal_text = "" }) {
    const errors = {};

    if (!mood) {
        errors.mood = "Choose how you feel today";
    }

    if (gratitude_note.length > 1000) {
        errors.gratitude_note = "Gratitude note can be up to 1000 characters";
    }

    if (journal_text.length > 5000) {
        errors.journal_text = "Journal can be up to 5000 characters";
    }

    return errors;
}

export function validateHabitName(name = "") {
    const length = name.trim().length;
    if (length < 2 || length > 100) {
        return "Habit name must be 2 to 100 characters";
    }
    return "";
}

export function validateGoalTitle(title = "") {
    const length = title.trim().length;
    if (length < 2 || length > 150) {
        return "Goal must be 2 to 150 characters";
    }
    return "";
}

export function validateGlasses(value) {
    const number = Number(value);
    if (!Number.isInteger(number) || number < 1 || number > 30) {
        return "Glasses must be a whole number from 1 to 30";
    }
    return "";
}

export function validateQuote({ quote_text = "", author = "" }) {
    const errors = {};
    const length = quote_text.trim().length;

    if (length < 5 || length > 500) {
        errors.quote_text = "Quote must be 5 to 500 characters";
    }

    if (author.trim().length > 100) {
        errors.author = "Author can be up to 100 characters";
    }

    return errors;
}

export function validateProfile({ name = "", daily_water_target }) {
    const errors = {};
    const length = name.trim().length;

    if (length < 2 || length > 100) {
        errors.name = "Name must be 2 to 100 characters";
    }

    const target = Number(daily_water_target);
    if (!Number.isInteger(target) || target < 1 || target > 30) {
        errors.daily_water_target = "Daily water goal must be 1 to 30 glasses";
    }

    return errors;
}



const AVATAR_TYPES = ["image/jpeg", "image/png"];
const AVATAR_MAX_SIZE = 2 * 1024 * 1024; // 2 MB, same limit as the backend

// Checks a chosen image BEFORE it is uploaded, so the user gets an instant message.
// The backend checks again, because the browser can never be fully trusted.
export function validateImageFile(file) {
    if (!file) return "";
    if (!AVATAR_TYPES.includes(file.type)) {
             return "Choose a JPG or PNG image";
    }
    if (file.size > AVATAR_MAX_SIZE) {
        return "The image must be smaller than 2 MB";
    }
    return "";
}

export function validateSavedNote(note = "") {
    if (note.trim().length > 300) {
        return "Note can be up to 300 characters";
    }
    return "";
}

export function validatePromptText(text = "") {
    const length = text.trim().length;
    if (length < 5 || length > 300) {
        return "Prompt must be 5 to 300 characters";
    }
    return "";
}
