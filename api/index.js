'use strict';

const { server, initDatabase } = require('../server');

let initPromise = null;

function ensureInit() {
  if (!initPromise) {
    initPromise = initDatabase().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

module.exports = async function handler(req, res) {
  await ensureInit();
  server.emit('request', req, res);
};
