import axios from "axios";

export default async function FetchX(url, body, timeout = 30000) {
    let success = false;
    let error = null;
    let data = null;

    try {
        const response = await axios.post(url, body, {
            headers: {
                "Content-Type": "application/json",
            },
            timeout,
        });

        success = true;
        data = response.data;
    } catch (err) {
        // Optional: console.log(err); for debugging

        if (err.code === "ECONNABORTED") {
            // Timeout error
            error = new Error("Request timed out");
        } else if (err.response) {
            // Server responded with a status outside 2xx
            const status = err.response.status;
            const statusText = err.response.statusText;
            const responseMessage = err.response.data?.message || "";
            error = new Error(
                `Request failed with status ${status}: ${statusText}. ${responseMessage}`
            );
        } else if (err.request) {
            // Request made but no response
            error = new Error("No response received from the server");
        } else {
            // Unknown error
            error = new Error(`Unexpected error: ${err.message}`);
        }
    }

    return { success, error, data };
}

export async function getX(url, timeout = 30000) {
    let success = false;
    let error = null;
    let data = null;

    try {
        const response = await axios.get(url, {
            timeout,
        });

        success = true;
        data = response.data;
    } catch (err) {
        // Optional: console.log(err); for debugging

        if (err.code === "ECONNABORTED") {
            // Timeout error
            error = new Error("Request timed out");
        } else if (err.response) {
            // Server responded with a status outside 2xx
            const status = err.response.status;
            const statusText = err.response.statusText;
            const responseMessage = err.response.data?.message || "";
            error = new Error(
                `Request failed with status ${status}: ${statusText}. ${responseMessage}`
            );
        } else if (err.request) {
            // Request made but no response
            error = new Error("No response received from the server");
        } else {
            // Unknown error
            error = new Error(`Unexpected error: ${err.message}`);
        }
    }

    return { success, error, data };
}
