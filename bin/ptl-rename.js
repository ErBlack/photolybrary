#!/usr/bin/env node

import { program } from 'commander';
import pkg from '../package.json' with { type: 'json' };
import rename from '../lib/rename.js';

program
    .version(pkg.version)
    .description('Rename images')
    .argument('<paths...>')
    .option('-d, --dry-run', 'Log only')
    .action((paths, options) => {
        rename(paths, options.dryRun);
    });

program.parse();
