import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from "@langchain/google-genai";
import { WebPDFLoader } from "@langchain/community/document_loaders/web/pdf";

export async function GET(req) {

    const reqUrl = req.url;
    const {searchParams} = new URL(reqUrl);
    const pdfUrl=searchParams.get('pdfUrl');

    const loader = new WebPDFLoader(pdfUrl);
    const docs = await loader.load();

    // 2. Concatenate all pages/texts into one string
    const fullText = docs.map(doc => doc.pageContent).join("\n").slice(0, 5000); // Gemini limit is ~8k tokens; truncate if needed

    // 3. Summarize using Gemini LLM
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server configuration error: GOOGLE_GENERATIVE_AI_API_KEY is not set." },
        { status: 500 }
      );
    }

    const model = new GoogleGenerativeAI({
      apiKey,
      model: "gemini-1.5-flash", // Use LLM model, not embedding
    });

    const prompt = `Please summarize the following document clearly and concisely:\n\n${fullText}`;
    const summary = await model.invoke(prompt);

    return NextResponse.json(summary);



  //   if (!pdfUrl) {
  //       return NextResponse.json(
  //         { error: 'Missing query parameter: url' },
  //         { status: 400 }
  //       );
  //     }


  // const payload = {
  
  //   "functions": null,
  //   "variables": {},
  //    "documents": [pdfUrl],
  //   "task_instructions": "Write an detailed and helpful summary of the above document:",
  //   "merge_instructions": "- Summarise the documents into a single document that captures the essence of both.\n- Avoid simply concatenating the contents of the documents together. instead, include the most important information from each.\n- Don't include any information that is not in the documents.\n- Preserve the structure and formatting of the documents.",
  //   "selected_model": "gpt_4_o",
  //   "chain_type": "map_reduce",
  //   "selected_asr_model": null,
  //   "google_translate_target": null,
  //   "avoid_repetition": true,
  //   "num_outputs": 1,
  //   "quality": 1.0,
  //   "max_tokens": 512,
  //   "sampling_temperature": 0.1,
  //   "response_format_type": null
  // };

  // try {
  //   const response = await fetch("https://api.gooey.ai/v2/doc-summary", {
  //     method: "POST",
  //     headers: {
  //       "Authorization": "bearer " + process.env.NEXT_PUBLIC_GOOEY_API,
  //       "Content-Type": "application/json"
  //     },
  //     body: JSON.stringify(payload)
  //   });

  //   if (!response.ok) {
  //     return NextResponse.json(
  //       { error: "Failed to fetch summary", status: response.status },
  //       { status: response.status }
  //     );
  //   }

  //   const result = await response.json();
  //   return NextResponse.json(result);
  // } catch (error) {
  //   return NextResponse.json(
  //     { error: error.message },
  //     { status: 500 }
  //   );
  // }
}

