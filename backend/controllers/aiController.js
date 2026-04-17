const axios = require("axios");
const pdfParse = require("pdf-parse");
const fs = require("fs");



exports.chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    const options = {
      method: "GET",
      url: "https://free-chatgpt-api.p.rapidapi.com/chat-completion-one",
      params: { prompt: message },
      headers: {
        "x-rapidapi-key": "e648bca671msh48c33cdf277aeb2p1d23d9jsn20e920fd76af", 
        "x-rapidapi-host": "free-chatgpt-api.p.rapidapi.com",
        "Content-Type": "application/json"
      }
    };

    const response = await axios.request(options);

    const apiData = response.data;

let reply = "";


if (Array.isArray(apiData)) {
  reply = apiData[0]?.response || "No response";
} else if (typeof apiData === "object") {
  reply = apiData.response || JSON.stringify(apiData);
} else {
  reply = apiData;
}

res.json({ response: reply });

  } catch (error) {
    console.error("Chat Error:", error.message);

    res.status(500).json({
      message: "AI service error",
      error: error.message
    });
  }
};




exports.generateTestFromPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "PDF file is required" });
    }

    const pdfBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(pdfBuffer);

    const prompt = `Generate 10 MCQ questions in JSON format:

${pdfData.text.substring(0, 3000)}`;

    const options = {
      method: "GET",
      url: "https://free-chatgpt-api.p.rapidapi.com/chat-completion-one",
      params: { prompt: prompt },
      headers: {
        "x-rapidapi-key": "e648bca671msh48c33cdf277aeb2p1d23d9jsn20e920fd76af",
        "x-rapidapi-host": "free-chatgpt-api.p.rapidapi.com",
        "Content-Type": "application/json"
      }
    };

    const response = await axios.request(options);

    // delete uploaded file
    fs.unlinkSync(req.file.path);

    let questions;

    try {
      const text =
        typeof response.data === "string"
          ? response.data
          : JSON.stringify(response.data);

      const jsonMatch = text.match(/\{[\s\S]*\}/);
      questions = JSON.parse(jsonMatch ? jsonMatch[0] : text);
    } catch (e) {
      questions = { questions: [], rawResponse: response.data };
    }

    res.json(questions);

  } catch (error) {
    console.error("PDF Error:", error.message);

    if (req.file) fs.unlinkSync(req.file.path);

    res.status(500).json({
      message: "Error generating test",
      error: error.message
    });
  }
};