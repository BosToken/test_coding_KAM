import client from "./client";

export const login = async (credentials) => {
    try {
        const response = await client.post(`/api/login`, credentials);
        return response.data;
    } catch (error) {
        console.error("Error logging in:", error);
        throw error;
    }
};
