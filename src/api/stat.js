import axios from "axios";

const baseUrl = "/test-api";

export const checkHealth = async () => {
    try {
        const response = await axios.get(`${baseUrl}`);
        return response.data;
    } catch (error) {
        console.error("Error checking health:", error);
        throw error;
    }
}

export const checkStats = async () => {
    try {
        const response = await axios.get(`${baseUrl}/api/stats`);
        return response.data;
    } catch (error) {
        console.error("Error checking health:", error);
        throw error;
    }
}