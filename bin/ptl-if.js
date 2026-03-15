#!/usr/bin/env node

import { program } from 'commander';
import pkg from '../package.json' with { type: 'json' };
import instafuck from '../lib/instafuck.js';

program
    .version(pkg.version)
    .description('Fuck instagram')
    .argument('<paths...>')
    .option('-d, --dry-run', 'Log only')
    .action((paths, options) => {
        instafuck(paths, options.dryRun);
    });

program.parse();
