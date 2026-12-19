
import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "MOFF conectado", online: true });
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Falta el mensaje" });
    }

    const response = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.NVIDIA_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "meta/llama-3.1-8b-instruct",
          messages: [
            { role: "system", content: "Eres MOFF, un asistente inteligente que habla español." },
            { role: "user", content: message }
          ],
          max_tokens: 500
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: "Error de NVIDIA" });
    }

    return res.status(200).json({
      reply: data.choices?.[0]?.message?.content || "No recibí respuesta."
    });
  } catch {
    return res.status(500).json({ error: "Error de conexión" });
  }
});

export default app;
