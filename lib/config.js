'use strict';

function loadConfig() {
  return {
    endpoint: process.env.LLM_RELAY_LITE_ENDPOINT || 'http://localhost:8080',
    token: process.env.LLM_RELAY_LITE_TOKEN || '',
  };
}

module.exports = { loadConfig };
