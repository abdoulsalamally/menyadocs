# MenyaDocs

**An AI-powered PDF workspace for document exploration, contextual Q&A, and research notes.**

MenyaDocs is a web application that brings PDF reading and note-taking into one workspace. It combines document upload and text processing with vector embeddings and language-model-powered assistance, allowing users to explore document content and build notes around their research.

## Overview

Working with lengthy documents often means switching between a PDF reader, a note-taking application, and separate AI tools. MenyaDocs explores a more integrated workflow by bringing these capabilities together.

Users can upload PDF documents, open them in a dedicated workspace, select text to request AI-assisted explanations based on retrieved document content, and maintain notes alongside the document.

## Implemented Features

- **PDF upload and storage:** Upload PDF files through the application and store them using Convex file storage.
- **Document text extraction:** Extract text from uploaded PDFs using LangChain's `WebPDFLoader`.
- **Text chunking:** Split extracted content into smaller chunks using `RecursiveCharacterTextSplitter`.
- **Vector embeddings:** Generate document embeddings with Google's `text-embedding-004` embedding model.
- **Vector search:** Retrieve relevant document chunks through Convex vector search.
- **Contextual AI assistance:** Select text in the editor to request an AI-generated response using retrieved document content as context.
- **PDF workspace:** View the original PDF alongside a rich-text editing area.
- **Rich-text notes:** Format notes with editor features such as headings, lists, highlighting, text alignment, underline, and code formatting.
- **Notes persistence:** Save notes to Convex when using the AI assistance and summarization actions, and retrieve saved notes when reopening a workspace.
- **Notes export:** Download workspace notes as a plain-text file.
- **Authentication:** User sign-in and account management through Clerk.
- **Plan interface:** Includes Free and Pro plan screens with PayPal checkout integration.

> **Implementation note:** Some capabilities shown on the landing page are not fully implemented. In particular, ordinary editor changes are not currently auto-saved, and the document summarization workflow needs further validation. This README intentionally describes the behavior visible in the current code rather than treating every advertised feature as production-ready.

## Application Workflow

```mermaid
flowchart TD
    A[User signs in] --> B[Uploads a PDF]
    B --> C[Convex file storage]
    C --> D[PDF text extraction]
    D --> E[Text chunking]
    E --> F[Google text embeddings]
    F --> G[Convex vector database]
    G --> H[Document workspace]
    H --> I[PDF viewer and notes editor]
    I --> J[User selects text]
    J --> K[Vector similarity search]
    K --> L[Relevant document chunks]
    L --> M[Gemini AI response]
    M --> N[Response added to notes]
    N --> O[Notes stored in Convex]
```

## Architecture

MenyaDocs uses a Next.js application with Convex as its backend data and storage layer.

### Document ingestion

1. The user selects a PDF from the dashboard.
2. The application requests a temporary upload URL from Convex.
3. The PDF is uploaded to Convex file storage.
4. File metadata is saved in the `pdfFiles` table.
5. The PDF processing API extracts its text.
6. Extracted text is divided into chunks of approximately 1,000 characters, with a 20-character overlap.
7. The chunks are converted into vector embeddings and stored through the Convex vector store, with the associated file ID in their metadata.

### Contextual question answering

1. The user selects text in the workspace editor.
2. The selected text is submitted as a search query.
3. The vector store performs similarity search.
4. Retrieved document content is passed to the Gemini chat model.
5. The generated response is inserted into the editor and the resulting notes are saved to Convex.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | Next.js 15, React 18 |
| Language | JavaScript, TypeScript |
| Styling | Tailwind CSS |
| UI components | Radix UI, custom components, Lucide React |
| Rich-text editing | Tiptap |
| Authentication | Clerk |
| Backend and database | Convex |
| AI orchestration | LangChain |
| Language model | Google Gemini |
| Embeddings | Google Generative AI — `text-embedding-004` |
| Document processing | LangChain WebPDFLoader |
| Payments | PayPal React SDK |
| HTTP requests | Axios |

## Project Structure

```text
menyadocs/
├── configs/
│   └── AIModel.js
├── convex/
│   ├── _generated/
│   ├── fileStorage.js
│   ├── messages.ts
│   ├── myActions.js
│   ├── notes.js
│   ├── schema.js
│   └── user.js
├── public/
│   ├── logo.png
│   └── pdf.png
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── api/
│   │   │   ├── pdf-loader/
│   │   │   └── pdf_summarizer/
│   │   ├── dashboard/
│   │   ├── workspace/
│   │   ├── layout.js
│   │   └── provider.js
│   ├── components/
│   ├── lib/
│   └── middleware.ts
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- A Convex account and deployment
- A Clerk application
- Google Generative AI credentials
- A PayPal developer application if using the payment integration

### Installation

Clone the repository:

```bash
git clone https://github.com/abdoulsalamally/menyadocs.git
cd menyadocs
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Copy the example environment file to `.env.local` in the project root and fill in the values:

```bash
cp .env.example .env.local
```

The example file lists the configuration used by the application:

```env
NEXT_PUBLIC_CONVEX_URL=
NEXT_PUBLIC_PAYPAL_CLIENT_ID=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
GOOGLE_GENERATIVE_AI_API_KEY=
```

Keep `GOOGLE_GENERATIVE_AI_API_KEY` server-side. Do not rename it with the `NEXT_PUBLIC_` prefix or expose it to browser code.

**Convex configuration:** The embedding actions run in Convex, so configure the same Google API key in the Convex deployment environment as well as your local Next.js environment. For the active Convex deployment, run:

```bash
npx convex env set GOOGLE_GENERATIVE_AI_API_KEY
```

When prompted, provide the key securely. Repeat this for each Convex deployment (for example, development and production). The value in `.env.local` is used by Next.js server-side code; it is not automatically copied into Convex deployment settings.

The `.env` and `.env.local` files are ignored by Git. Only `.env.example` is committed, with empty values. Never commit real credentials.

### Convex Setup

Configure the Convex deployment and ensure the application is connected to the correct deployment URL.

The repository includes Convex schema definitions and functions for:

- PDF metadata and storage references
- User records and plan information
- Document embeddings and vector search
- Workspace notes

### Run Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Available scripts:

```bash
npm run dev      # Start development server
npm run build    # Build the application
npm run start    # Start the production server
npm run lint     # Run the configured lint command
```

## Current Development Status

MenyaDocs is an ongoing project. The repository contains the core PDF ingestion, embedding, vector retrieval, workspace, and note-taking implementation.

Areas that need further development and validation include:

- Reliable automatic saving of manual editor changes.
- More robust document summarization and long-document handling.
- Improved document-level filtering during vector retrieval.
- Stronger server-side authorization and file ownership checks.
- PDF upload validation and processing error handling.
- Secure API credential management.
- Automated tests and deployment documentation.

## Roadmap

Potential improvements include:

- More reliable long-document summarization.
- Improved retrieval accuracy and document filtering.
- Better note management and export formats.
- More comprehensive document processing, including scanned PDF support.
- Enhanced collaboration and sharing workflows.
- Improved access control and production deployment hardening.

These are planned improvements, not claims about existing functionality.

## Contributing

Contributions, suggestions, and feedback are welcome. If you would like to contribute, consider opening an issue to discuss a proposed change before submitting a pull request.

## License

This project is licensed under the [MIT License](LICENSE).
