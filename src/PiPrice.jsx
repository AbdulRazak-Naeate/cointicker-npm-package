
const { getTicker } = require("./api");
import { useState,useEffect } from "react";
/**
 * @param {{ apiKey: string, from: string, amount: number, className?: string }} props
 */
function PiPrice({ apiKey, from, amount, className }) {
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getTicker(apiKey, from, "PI", amount);
        setPrice(data.amountToPi);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    })();
  }, [apiKey, from, amount]);

  if (loading) return React.createElement("span", null, "Loading...");
  if (price === null) return React.createElement("span", null, "Error fetching price");

  return React.createElement("span", { className }, `${price.toFixed(2)} π`);
}

module.exports = PiPrice;
