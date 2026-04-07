// export async function getZohoAccessToken() {
//     try {
//         const res = await fetch(
//             `${process.env.ZOHO_API_DOMAIN}/oauth/v2/token`,
//             {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/x-www-form-urlencoded",
//                 },
//                 body: new URLSearchParams({
//                     refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
//                     client_id: process.env.ZOHO_CLIENT_ID!,
//                     client_secret: process.env.ZOHO_CLIENT_SECRET!,
//                     grant_type: "refresh_token",
//                 }),
//             }
//         );

//         const text = await res.text();
//         console.log("TOKEN RAW:", text);

//         if (!res.ok) {
//             throw new Error(`Token API failed: ${text}`);
//         }

//         const data = JSON.parse(text);

//         if (!data.access_token) {
//             throw new Error("No access_token in response");
//         }

//         return data.access_token;
//     } catch (err: any) {
//         console.error("TOKEN ERROR:", err.message);
//         throw err;
//     }
// }


export async function getZohoAccessToken() {
    const res = await fetch(
        `https://accounts.zoho.in/oauth/v2/token`, // ✅ FIXED
        {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
                refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
                client_id: process.env.ZOHO_CLIENT_ID!,
                client_secret: process.env.ZOHO_CLIENT_SECRET!,
                grant_type: "refresh_token",
            }),
        }
    );

    const data = await res.json();
    return data.access_token;
}
