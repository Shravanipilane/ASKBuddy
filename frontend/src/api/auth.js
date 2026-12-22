// This file is the ONLY place where the frontend talks to the backend for login, sign up
// and the Profile page.
//
// Backend routes it uses (all in backend/app/.../auth.py):
//   POST /auth/signup     POST /auth/login
//   PUT  /auth/me         PUT  /auth/password
// Make sure FastAPI allows our address with CORS (http://localhost:5173).

import { API_ORIGIN_URL } from "./config";

const API_URL = API_ORIGIN_URL;

// The backend routes PUT /auth/me and PUT /auth/password are ready, so this is true.
// Set it to false to go back to saving profile changes only in the browser.
const USE_BACKEND_PROFILE = true;

// FastAPI sends errors as { detail: "text" } or { detail: [ { msg: "..." } ] }
function readError(data, fallback) {
    const detail = data && data.detail;
    if (Array.isArray(detail)) return detail.map((d) => d.msg).join(", ") || fallback;
    return detail || fallback;
}

async function request(path, body) {
    let res;
    try {
        res = await fetch(`${API_URL}${path}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
    } catch (err) {
        throw new Error("Cannot reach the server. Is the backend running?");
    }

    let data = {};
    try {
        data = await res.json();
    } catch {
        /* empty or non-JSON response */
    }

    if (!res.ok) {
        throw new Error(readError(data, "Something went wrong"));
    }

    return data;
}

function saveSession(data) {
    if (data.access_token) {
        sessionStorage.setItem("token", data.access_token);
    }
    if (data.user) {
        sessionStorage.setItem("user", JSON.stringify(data.user));
    }
}

export async function signup({ name, email, studentClass, stream, password }) {
    const data = await request("/auth/signup", {
        name,
        email,
        class_level: studentClass, // frontend field -> backend field
        stream,
        password,
    });
    saveSession(data);
    return data;
}

export async function login({ email, password }) {
    const data = await request("/auth/login", { email, password });
    saveSession(data);
    return data;
}

export function logout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
}

export function getToken() {
    return sessionStorage.getItem("token");
}

// The logged-in student saved at login/sign up (or null)
export function getUser() {
    try {
        return JSON.parse(sessionStorage.getItem("user") || "null");
    } catch {
        return null;
    }
}

// Sends a PUT with the login token. Used by the two Profile functions below.
async function authedPut(path, body) {
    let res;
    try {
        res = await fetch(`${API_URL}${path}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`,
            },
            body: JSON.stringify(body),
        });
    } catch {
        throw new Error("Cannot reach the server. Is the backend running?");
    }

    const data = await res.json().catch(() => ({}));

    if (res.status === 401) {
        // Token missing or expired: ask the student to log in again
        logout();
        throw new Error("Your session ended. Please log in again.");
    }
    if (!res.ok) throw new Error(readError(data, "Something went wrong."));
    return data;
}

// Used by the Profile page. Returns the updated user.
export async function updateProfile({ name, email, studentClass, stream }) {
    const current = getUser() || {};
    let updated = { ...current, name, email, class_level: studentClass, stream };

    if (USE_BACKEND_PROFILE) {
        const data = await authedPut("/auth/me", { name, email, class_level: studentClass, stream });
        updated = data.user || data;
    }

    sessionStorage.setItem("user", JSON.stringify(updated));
    return updated;
}

// Used by the Profile page "Change password" card.
export async function changePassword({ currentPassword, newPassword }) {
    if (!USE_BACKEND_PROFILE) {
        throw new Error("Changing the password needs the backend. Connect PUT /auth/password first.");
    }
    return authedPut("/auth/password", {
        current_password: currentPassword,
        new_password: newPassword,
    });
}