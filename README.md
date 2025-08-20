"# cointicker-npm-package" 

🚀 Installation
## NPM
npm install cointickerapi

## Yarn

yarn add cointickerapi


📖 Usage
1. Using the Fetch Function (Node.js / Next.js server / backend)
// CommonJS
const { getTicker } = require("cointickerapi");

// ES Module / TypeScript
// import { getTicker } from "cointickerapi";

(async () => {
  const data = await getTicker(
    "YOUR_API_KEY", // API Key
    "USD",          // From currency
    "PI",           // To currency
    40              // Amount
  );

  console.log("Converted:", data.amountToPi, "π");
})();


2. Using the React Component (Client-side)
import React from "react";
import { PiPrice } from "cointickerapi";

function App() {
  return (
    <div>
      <h1>Pi Ticker</h1>
      <PiPrice apiKey="YOUR_API_KEY" from="USD" amount={40} />
    </div>
  );
}

export default App;


This will render something like:

112.48 π

⚡ API Reference
getTicker(apiKey, from, to, amount)

apiKey: string – Your API key

from: string – Currency to convert from (e.g. "USD", "GHS")

to: string – Currency to convert to (usually "PI")

amount: number – Amount to convert

Returns a Promise resolving to an object like:

{
  "from": "USD",
  "to": "PI",
  "amount": 40,
  "amountToPi": 112.48277607491353,
  "Pi-USD": 0.35561,
  "USD-USD": 1
}
