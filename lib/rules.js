const MAX = 72;
const TYPES = ['feat', 'fix', 'chore', 'docs', 'refactor', 'test'];

module.exports = function lint(msg) {
  const errors = [];
  const line = msg.split('\n')[0].trim();
  if (line.length > MAX) errors.push(`subject too long (${line.length}/${MAX})`);
  if (!line) errors.push('empty subject');
  const m = line.match(/^(\w+)($$.+$$)?: .+/);
  if (!m) errors.push('expected "type: subject"');
  else if (!TYPES.includes(m[1])) errors.push(`unknown type "${m[1]}"`);
  return errors;
};
