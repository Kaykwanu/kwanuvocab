export default async function handler(req: any, res: any) {
  try {
    const response = await fetch(
      "https://docs.google.com/spreadsheets/d/1CRbm94UG6gPyysrm9um9FQyTWtiEdMgks2Zvvy7O-dU/export?format=csv&gid=0"
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch Google Sheet CSV: Status ${response.status}`);
    }
    const csvText = await response.text();
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).send(csvText);
  } catch (error: any) {
    console.error("Error proxying words CSV:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
}
