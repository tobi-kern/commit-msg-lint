const cfg = require('./config')();

module.exports = function lint(msg) {
  const errors = [];
  const line = msg.split('\n')[0].trim();
  if (line.length > cfg.max) errors.push(`subject too long (${line.length}/${cfg.max})`);
  if (!line) errors.push('empty subject');
  const m = line.match(/^(\w+)(?:$$(.+)$$)?: .+/);
  if (!m) errors.push('expected "type: subject"');
  else {
    if (!cfg.types.includes(m[1])) errors.push(`unknown type "${m[1]}"`);
    if (m[2] && cfg.scopes.length && !cfg.scopes.includes(m[2])) errors.push(`unknown scope "${m[2]}"`);
  }
  return errors;
};
