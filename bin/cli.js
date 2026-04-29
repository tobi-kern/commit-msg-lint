#!/usr/bin/env node
const fs = require('fs');
const lint = require('../lib/rules');

const file = process.argv[2];
if (!file) { console.error('usage: commit-msg-lint <msgfile>'); process.exit(2); }

const errors = lint(fs.readFileSync(file, 'utf8'));
if (errors.length) {
  errors.forEach(e => console.error('✖ ' + e));
  process.exit(1);
}
