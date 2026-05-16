const fs = require('fs');
const path = require('path');

const DEFAULTS = { max: 72, types: ['feat', 'fix', 'chore', 'docs', 'refactor', 'test'], scopes: [] };

module.exports = function load() {
  const p = path.join(process.cwd(), '.commitlintrc.json');
  if (!fs.existsSync(p)) return DEFAULTS;
  return Object.assign({}, DEFAULTS, JSON.parse(fs.readFileSync(p, 'utf8')));
};
