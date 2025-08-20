/**
 * @typedef {Object} TickerResponse
 * @property {string} from
 * @property {string} to
 * @property {number} amount
 * @property {number} amountToPi
 * @property {Record<string, any>} [key]
 */

/**
 * Fetch ticker conversion from API
 * @param {string} apiKey - Your API key
 * @param {string} from - Base currency (e.g., "USD")
 * @param {string} to - Target currency (e.g., "PI")
 * @param {number} amount - Amount to convert
 * @returns {Promise<TickerResponse>}
 */
async function getTicker(apiKey, from, to, amount) {
  const url = `https://testnet.cointickerapi.com/api/v1/ticker?key=${apiKey}&from=${from}&to=${to}&amount=${amount}`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json();
}

module.exports = { getTicker };
