# DataTalk

A local AI-powered data exploration app built with React, Node.js, and PandasAI. It allows you to upload local CSV files and query them using natural language. It can answer questions, summarize data, and even plot charts!

## Prerequisites
To run this application locally, you will need:
- **Node.js** (v18+ recommended)
- **Python** (v3.9+ recommended)
- **pip** (Python package manager)

## Setup Instructions

### 1. Install Node Dependencies
Open your terminal in the project root and run:
```bash
npm install
```

### 2. Install Python Dependencies
The app uses Python and `pandasai` to interact with your data. Install the required Python packages:
```bash
pip install pandas pandasai matplotlib
```
*(If you are on a system that restricts global installs, you may need to use `pip install --break-system-packages` or set up a virtual environment).*

### 3. Setup your Gemini API Key
This app uses the Gemini API via PandasAI to understand your natural language queries.
1. Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/).
2. Create a file named `.env` in the root of this project (next to `package.json`).
3. Add your key to the `.env` file like this:
```
GEMINI_API_KEY=your_actual_api_key_here
```

### 4. Run the Application
Start the development server:
```bash
npm run dev
```
Open your browser and navigate to the URL shown in your terminal (usually `http://localhost:3000`).

## How to use
1. Go to the **Data Sources** tab and upload a CSV file from your local machine.
2. Navigate to the **Data Explorer** tab.
3. Type a natural language query in the chat bar. For example:
   - *"Show me the top 10 rows"*
   - *"What is the average revenue by region?"*
   - *"Plot a bar chart of sales by category"*

Your data is processed **locally** on your machine using Python and Pandas. Only the schema/metadata and your natural language query are sent to the Gemini API to generate the code necessary to answer your question!
