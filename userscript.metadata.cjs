const pkg = require('./package.json');

const COMMON_HEADERS = {
  name: 'WTR Lab Uncensor',
  namespace: 'http://tampermonkey.net/',
  description: pkg.description,
  author: pkg.author,
  license: pkg.license,
  match: 'https://wtr-lab.com/en/novel/*/*/*',
  icon: 'https://www.google.com/s2/favicons?sz=64&domain=wtr-lab.com',
  homepageURL: pkg.homepage,
  supportURL: pkg.bugs.url,
  grant: [
    'GM_registerMenuCommand',
    'GM_getValue',
    'GM_setValue',
  ],
  'run-at': 'document-idle',
};

function getStandardHeaders(vars = {}) {
  return {
    ...COMMON_HEADERS,
    version: vars.isDev ? `${pkg.version}-build.[buildNo]` : pkg.version,
    updateURL: `${pkg.repository.url.replace(/\.git$/, '').replace('https://github.com/', 'https://raw.githubusercontent.com/')}/main/dist/wtr-lab-uncensor.user.js`,
  };
}

function getGreasyForkHeaders() {
  return {
    ...COMMON_HEADERS,
    version: pkg.version,
  };
}

module.exports = {
  getStandardHeaders,
  getGreasyForkHeaders,
};
