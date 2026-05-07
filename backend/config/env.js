function getEnv(key, fallback) {
  const v = process.env[key];
  if (v === undefined || v === null || v === '') return fallback;
  return v;
}

module.exports = {
  getEnv
};

