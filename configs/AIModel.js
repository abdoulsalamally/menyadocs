const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = "AIzaSyDi21tmFyVLCG41Wbnp0VuPF0QlG2TFT-s";

let genAI;
try {
    genAI = new GoogleGenerativeAI(apiKey);
} catch (error) {
    console.error("Error initializing GoogleGenerativeAI:", error);
    throw error; // Re-throw the error if necessary
}

let model;
try {
    model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
    });
} catch (error) {
    console.error("Error getting generative model:", error);
    throw error; // Re-throw the error if necessary
}

const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",
};

let chatSession;
try {
    chatSession = model.startChat({
        generationConfig,
        history: [],
    });
} catch (error) {
    console.error("Error starting chat session:", error);
    throw error; // Re-throw the error if necessary
}

export { chatSession };
