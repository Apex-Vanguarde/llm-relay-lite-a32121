'use strict';

const { loadConfig } = require('./lib/config');

function main() {
  const config = loadConfig();
  console.log(`Llm Relay Lite: using ${config.endpoint}`);
}

main();
