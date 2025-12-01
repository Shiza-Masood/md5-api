import crypto from "crypto";

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed: use POST" });
  }

  try {
    const { text } = req.body;

    if (!text && text !== "") {
      return res.status(400).json({ error: "Missing 'text' field in body" });
    }

    const hash = crypto.createHash("md5").update(text, "utf8").digest("hex");

    return res.status(200).json({ md5: hash });

  } catch (error) {
    console.error("MD5 error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
