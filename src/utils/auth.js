const TOKEN_KEY = "auth_token";
const TOKEN_TYPE_KEY = "auth_token_type";

const setCookie = (name, value, maxAgeSeconds) => {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax`;
};

const getCookie = (name) => {
    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : null;
};

const removeCookie = (name) => {
    document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
};

export const saveAuth = ({ token, expires_in, token_type }) => {
    setCookie(TOKEN_KEY, token, expires_in);
    setCookie(TOKEN_TYPE_KEY, token_type || "Bearer", expires_in);
};

export const getToken = () => getCookie(TOKEN_KEY);

export const getTokenType = () => getCookie(TOKEN_TYPE_KEY) || "Bearer";

export const isAuthenticated = () => Boolean(getToken());

export const clearAuth = () => {
    removeCookie(TOKEN_KEY);
    removeCookie(TOKEN_TYPE_KEY);
};
