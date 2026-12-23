export default async function handler(req, res) {
    const apiKey = process.env.GUARDIAN_API_KEY;

    if (!apiKey) {
        return res.status(500).json({
            error: "Guardian API key is missing"
        });
    }

    try {
        const url = new URL(
            "https://content.guardianapis.com/search"
        );

        url.searchParams.set("api-key", apiKey);

        const section = req.query.section;

        if (section) {
            url.searchParams.set("section", section);
        } else {
            url.searchParams.set("q", req.query.q || "india");
        }

        url.searchParams.set("show-fields", "trailText,thumbnail");
        url.searchParams.set("page-size", "20");
        url.searchParams.set("order-by", "newest");

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                error: data.message || "Guardian API error"
            });
        }

        return res.status(200).json(data.response);

    } catch (error) {
        return res.status(500).json({
            error: "Failed to fetch news"
        });
    }
}