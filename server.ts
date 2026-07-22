import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import multer from 'multer';
import fs from 'fs';
import { exec } from 'child_process';
import util from 'util';

const execPromise = util.promisify(exec);

const upload = multer({ dest: 'uploads/' });

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  app.use(express.json());

  // Serve generated charts
  const chartsDir = path.join(process.cwd(), 'exports', 'charts');
  if (!fs.existsSync(chartsDir)) {
    fs.mkdirSync(chartsDir, { recursive: true });
  }
  app.use('/charts', express.static(chartsDir));

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Track the current uploaded file
  let currentCsvPath = '';
  let currentColumns: string[] = [];
  
  // Upload CSV endpoint
  app.post('/api/upload', upload.single('file'), (req: any, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    currentCsvPath = req.file.path;
    
    // We can parse the first line to get columns for UI feedback
    const firstLine = fs.readFileSync(currentCsvPath, 'utf-8').split('\n')[0];
    if (firstLine) {
       currentColumns = firstLine.split(',').map(c => c.trim());
    }

    res.json({ 
      message: 'Data loaded successfully', 
      columns: currentColumns
    });
  });

  // Handle Natural Language Query using PandasAI
  app.post('/api/query', async (req, res) => {
    try {
      const { query } = req.body;
      
      if (!currentCsvPath) {
        return res.status(400).json({ error: 'Please upload a dataset first' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'Gemini API key is missing. Please set GEMINI_API_KEY environment variable.' });
      }

      // Execute Python script
      const scriptPath = path.join(process.cwd(), 'pandasai_wrapper.py');
      
      const { stdout, stderr } = await execPromise(`python3 ${scriptPath}`, {
        env: {
          ...process.env,
          CSV_PATH: currentCsvPath,
          QUERY: query,
          GEMINI_API_KEY: apiKey,
          CHARTS_DIR: chartsDir,
        }
      });

      if (stderr && !stdout) {
         console.error('Python Stderr:', stderr);
      }

      try {
        // Try to parse JSON output from python script
        const outputLines = stdout.trim().split('\n');
        // Get the last line in case pandasai printed warnings
        const lastLine = outputLines[outputLines.length - 1];
        
        const result = JSON.parse(lastLine);
        if (result.type === 'error') {
           return res.status(400).json({ error: result.error });
        }
        
        // return success
        res.json({ 
          type: result.type,
          value: result.value
        });

      } catch (parseErr: any) {
        console.error("Parse error. Python stdout was:", stdout);
        res.status(500).json({ error: 'Failed to parse PandasAI response', details: stdout });
      }

    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message });
    }
  });

  // Create default sample CSV for immediate testing if none exists
  const sampleCsvPath = path.join(process.cwd(), 'uploads', 'sample_data.csv');
  const uploadsDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  if (!fs.existsSync(sampleCsvPath)) {
    const sampleContent = `id,region,category,revenue_usd,growth_pct,status
#DT-9921,North America,Consumer Electronics,124500.00,12.4,Validated
#DT-9922,Western Europe,Apparel & Textiles,88230.50,-2.1,Validated
#DT-9923,APAC,Smart Home Devices,210000.00,34.8,Validated
#DT-9924,Latin America,Furniture,45120.00,0.0,Pending
#DT-9925,Middle East,Automotive Parts,312900.00,8.5,Validated
#DT-9926,North America,Services,15400.00,1.2,Validated`;
    fs.writeFileSync(sampleCsvPath, sampleContent, 'utf-8');
  }
  currentCsvPath = sampleCsvPath;
  currentColumns = ['id', 'region', 'category', 'revenue_usd', 'growth_pct', 'status'];

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
