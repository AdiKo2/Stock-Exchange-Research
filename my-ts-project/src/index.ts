import express from "express";
import path from "path";
import { Request, Response } from 'express';
import { SearchFormInputModel, SearchFormInputRaw } from "./form";
import { buildMagnaRequest } from "./websites/magna";

const app = express();
const PORT = process.env.PORT || 3000;

// Serve everything in the "public" folder (HTML, CSS, images, JS, etc.)
app.use(express.static(path.join(__dirname, '../public')));

console.log(path.join(__dirname, '../public'));
// (Optional) Explicit route for "/"
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'index.html'));
});

// Parse HTML form bodies (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// --- Your "function that does something" ---
function makeShout(text: string) {
  return (text || '').trim().toUpperCase() + '!';
}

// (Optional) tiny HTML escape to avoid injecting raw user input into HTML
function escapeHtml(str = '') {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m] || m));
}



// Handle the form submission
app.post('/submit', async (req: Request<{}, {}, SearchFormInputRaw>, res) => {
  try {
  const companySubmittedInfo = SearchFormInputModel.fromForm(req.body);
  var resultedUrl = buildMagnaRequest(companySubmittedInfo);
  console.log("Resulted URL is: ", resultedUrl.toString());
   const response = await fetch(resultedUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0", // sometimes required by servers
      },
    });

    const html = await response.text();

    // send raw HTML — unescaped — so browser renders it
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching the external page.");
  }
});

//   // Send back a simple HTML response showing the result
// res.send(`
//       <!doctype html>
//       <html><head><meta charset="utf-8"><title>Result</title></head>
//       <body>
//         <h1>Created Person</h1>
//         <pre>${escapeHtml(JSON.stringify(companySubmittedInfo, null, 2))}</pre>
//         <p><a href="/">Back</a></p>
//         <br />
//         <h1>Resulted URL</h1>
//         <pre>${escapeHtml(resultedUrl.toString())}</pre>
//         <p><a href="/">Back</a></p>
//         <br /> 
//         <h1> Wanted Url is </h1>
//         <pre>https://www.magna.isa.gov.il/?q=SELLA%20CAPITAL%20REAL%20ESTATE%20LTD&fd=01%2F01%2F2017&sub=2</pre>
//       </body>
//       </html>
//     `);;


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});