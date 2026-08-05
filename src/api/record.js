import client from "./client";

export const getRecords = async () => {
    try {
        const response = await client.get(`/api/records`);
        const formattedData = response.data.map(item => ({
            ...item,
            payload: typeof item.payload === 'string' ? JSON.parse(item.payload) : item.payload
        }));
        return formattedData;
    } catch (error) {
        console.error("Error checking health:", error);
        throw error;
    }
}

export const getRecordsDetail = async (id) => {
    try {
        const response = await client.get(`/api/records/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error checking health:", error);
        throw error;
    }
}

export const storeRecord = async (record) => {
    try {
        const response = await client.post(`/api/records`, record);
        return response.data;
    } catch (error) {
        console.error("Error checking health:", error);
        throw error;
    }
}

export const deleteRecord = async (id) => {
    try {
        const response = await client.delete(`/api/records/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error checking health:", error);
        throw error;
    }
}
