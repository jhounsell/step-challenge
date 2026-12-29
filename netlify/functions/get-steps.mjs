import { JWT } from "google-auth-library";

export default async function handler(request) {

    // Only allow GET requests
    if (request.method !== "GET") {
        return Response.json(
            { error: "Method not allowed" },
            { status: 405 }
        );
    }

    try {
        // Authenticate using the service account
        const auth = new JWT({
            email: process.env.GOOGLE_CLIENT_EMAIL,
            key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
            scopes: [
                "https://www.googleapis.com/auth/spreadsheets.readonly"
            ]
        });

        // Get access token
        const { token } = await auth.getAccessToken();

        // Identify the spreadsheet and range
        const spreadsheetId = process.env.GOOGLE_SHEET_ID;
        const urlParams = new URL(request.url) .searchParams;
        const year = urlParams.get("year") || "2027";
        const range = encodeURIComponent(`'${year}'!A1:Z1000`);

        // Request spreadsheet values
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`;

        const response = await fetch(url, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Google Sheets API returned ${response.status}`);
        }

        const data = await response.json();

        // Return spreadsheet data
        return Response.json(data);

    } catch (error) {
        console.error("Failed to retrieve spreadsheet:", error);

        return Response.json(
            { error: "Unable to retrieve spreadsheet data" },
            { status: 500 }
        );
    }
}