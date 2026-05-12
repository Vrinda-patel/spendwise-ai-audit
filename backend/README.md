# SpendWise AI Backend

This is the Express backend for the SpendWise AI application. It provides the API for auditing AI tools, capturing leads, and generating AI-powered summaries of spending habits.

## Technology Stack

- **Node.js**
- **Express.js**
- **MongoDB & Mongoose**
- **OpenAI API**
- **Helmet, Morgan, Express Rate Limit** (Security & Logging)

## Quick Start

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## Environment Variables

Create a \`.env\` file in the root of the \`backend\` directory:
\`\`\`env
PORT=5000
MONGO_URI=mongodb://localhost:27017/spendwise
OPENAI_API_KEY=your_optional_openai_api_key
\`\`\`

## Architecture

The backend follows a standard MVC architecture:
- \`/models\`: Mongoose schemas for \`Audit\` and \`Lead\`
- \`/controllers\`: Business logic handling HTTP requests
- \`/routes\`: Express router definitions
- \`/services\`: Deterministic logic for the \`auditEngine\` which calculates potential savings.
