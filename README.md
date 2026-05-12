# SpendWise AI

SpendWise AI is a modern, production-grade MERN stack SaaS application designed to help startups analyze their overspending on AI tools. By auditing team sizes, current subscriptions, and usage thresholds, SpendWise AI provides personalized recommendations to consolidate costs, downgrade unused premium seats, or leverage API volume discounts.

## Key Features

- **Multi-Step Audit Dashboard**: Enter the tools your team currently uses, along with spending and seat counts.
- **Deterministic Audit Engine**: Rule-based logic instantly calculates overlap, identifies ghost seats, and uncovers saving opportunities.
- **AI Executive Summary**: OpenAI-powered personalized summaries of your spending optimizations.
- **Interactive Analytics**: Beautiful, smooth animated charts built with Recharts and Framer Motion.
- **Shareable Reports**: Generate public, read-only URLs to share savings audits with your team or management.

## Tech Stack

### Frontend
- **Framework**: React.js + Vite
- **Styling**: Tailwind CSS v4 + shadcn/ui inspired components
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Charts & Animations**: Recharts, Framer Motion
- **Icons**: Lucide React

### Backend
- **Framework**: Node.js + Express.js
- **Database**: MongoDB Atlas (Mongoose)
- **Security & Utilities**: Helmet, Morgan, Express Rate Limit
- **AI Integration**: OpenAI API

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas cluster (or local MongoDB)
- OpenAI API Key (optional, falls back to deterministic summaries)

### Installation

1. **Clone the repository:**
   \`\`\`bash
   git clone <repository-url>
   cd credex-Assignment
   \`\`\`

2. **Backend Setup:**
   \`\`\`bash
   cd backend
   npm install
   \`\`\`
   - Create a \`.env\` file in the \`backend\` directory:
     \`\`\`env
     PORT=5000
     MONGO_URI=your_mongodb_connection_string
     OPENAI_API_KEY=your_openai_api_key
     \`\`\`
   - Start the backend server:
     \`\`\`bash
     npm run dev
     \`\`\`

3. **Frontend Setup:**
   \`\`\`bash
   cd ../frontend
   npm install
   \`\`\`
   - Create a \`.env\` file in the \`frontend\` directory (if using a different backend URL):
     \`\`\`env
     VITE_API_URL=http://localhost:5000/api
     \`\`\`
   - Start the frontend server:
     \`\`\`bash
     npm run dev
     \`\`\`

4. **View the Application:**
   Open your browser and navigate to \`http://localhost:5173\`.

---

## API Endpoints

- \`POST /api/audit/create\` - Create a new audit and get savings recommendations.
- \`GET /api/audit/:id\` - Fetch a specific audit by ID or public share ID.
- \`POST /api/audit/generate-summary\` - Generate an AI or deterministic summary for an audit.
- \`POST /api/lead/capture\` - Capture an email lead for unlocking a report.
- \`GET /api/pricing\` - Get generic pricing options for AI tools.

## Architecture & Code Quality
The application adheres to clean architecture principles with a modular folder structure. It includes modern styling using dark-mode specific tokens, error boundaries, loading skeletons, responsive tables, and interactive UI states for a premium SaaS feel.
