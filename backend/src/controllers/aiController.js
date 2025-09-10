import openai from "../lib/openai.js";

// Generate blog draft using AI
export const generateBlogWithAI = async (req, res) => {
  try {
    const { topic, category } = req.body;

    if (!topic) {
      return res.status(400).json({ message: "Topic is required" });
    }

    const prompt = `
      Write a blog draft about "${topic}" in the category "${
      category || "General"
    }".
      Generate:
      - A compelling blog title
      - A short subtitle
      - A blog description (at least 3 paragraphs)
      - Suggested category (if not provided)
      Format the response as JSON with keys: blogTitle, subTitle, description, category.
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // cheaper + good for text generation
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    let responseText = completion.choices[0].message.content;

    // Try to parse into JSON
    let blogDraft;
    try {
      blogDraft = JSON.parse(responseText);
    } catch (err) {
      // fallback if model didn’t return clean JSON
      blogDraft = { rawText: responseText };
    }

    res.status(200).json(blogDraft);
  } catch (error) {
    console.error("Error generating blog with AI:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};