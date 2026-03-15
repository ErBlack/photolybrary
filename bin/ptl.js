#!/usr/bin/env node

import { program } from 'commander';
import pkg from '../package.json' with { type: 'json' };

program
    .version(pkg.version)
    .command('rename', 'Rename images')
    .command('if', 'Rename images');

program.parse();