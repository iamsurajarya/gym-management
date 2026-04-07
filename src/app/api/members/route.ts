import { getZohoAccessToken } from "@/lib/zoho";

const ZOHO_CREATOR_API_BASE = "https://creator.zoho.in/api/v2";
const OWNER = process.env.ZOHO_OWNER_NAME;
const APP = "gym-membership-management";

export async function GET() {
    try {
        const token = await getZohoAccessToken();
        const url = `${ZOHO_CREATOR_API_BASE}/${OWNER}/${APP}/report/members_Report`;

        const res = await fetch(url, {
            headers: {
                Authorization: `Zoho-oauthtoken ${token}`,
                Accept: "application/json",
            },
        });

        const text = await res.text();
        if (!res.ok) {
            return Response.json({ error: "Zoho API failed", status: res.status, raw: text });
        }

        const data = JSON.parse(text);
        return Response.json(data);
    } catch (err: any) {
        return Response.json({ error: "Internal Server Error", message: err.message });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const token = await getZohoAccessToken();
        
        // Form link name is typically derived from report name
        const url = `${ZOHO_CREATOR_API_BASE}/${OWNER}/${APP}/form/members`;

        const res = await fetch(url, {
            method: "POST",
            headers: {
                Authorization: `Zoho-oauthtoken ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ data: body }),
        });

        const data = await res.json();

        if (!res.ok) {
            return Response.json(data, { status: res.status });
        }

        return Response.json(data);
    } catch (err: any) {
        return Response.json({ error: "Creation failed", message: err.message }, { status: 500 });
    }
}
