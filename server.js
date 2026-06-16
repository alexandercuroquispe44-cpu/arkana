const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
require("dotenv").config();
const path = require("path");
const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});

app.post("/chat", async (req, res) => {
  try {

    const pregunta = req.body.mensaje;

    const respuesta = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "Eres Arkana, una inteligencia artificial amigable, inteligente y útil."
        },
        {
          role: "user",
          content: pregunta
        }
      ]
    });

    res.json({
      respuesta: respuesta.choices[0].message.content
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      respuesta: "Error al conectar con Groq"
    });

  }
});
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "arkana.html"));
});
app.listen(3000, () => {
  console.log("Arkana conectada a Groq");
});