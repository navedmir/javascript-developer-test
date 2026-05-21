const { httpGet } = require('./mock-http-interface');

/**
 * Fetches Arnie quotes from the provided URLs
 * @param {GetArnieQuotesInput} urls - Array of URLs to fetch Arnie quotes from
 * @returns {ArnieQuoteResponse} Array of quote objects with 'Arnie Quote' or 'FAILURE' keys
 */
const getArnieQuotes = async (urls) => {
  return Promise.all(
    urls.map(async (url) => {
      try {
        const { status, body } = await httpGet(url);
        const { message } = JSON.parse(body);
        
        return status === 200
          ? { "Arnie Quote": message }
          : { FAILURE: message };
      } catch (error) {
        return { FAILURE: error.message };
      }
    }),
  );
};

module.exports = {
  getArnieQuotes,
};
