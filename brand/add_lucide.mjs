// Copyright Alejandro Martínez Corriá and the Thinkube contributors
// SPDX-License-Identifier: Apache-2.0

// Keep existing scripts working for names in the shared collection.
import { parseArgs } from 'node:util';
import { DEFAULT_OUT, writeLucide } from './build_icons.mjs';
import { sketches } from './sketch.mjs';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { color: { type: 'string', default: '#102f35' }, out: { type: 'string', default: DEFAULT_OUT } },
});
if (!positionals.length || positionals.some(name => !Object.hasOwn(sketches, name))) {
  throw new Error('Choose a sketch from brand/sketch.mjs or add a new drawing there first.');
}
writeLucide(positionals, values.out, values.color);
