import { spawn } from 'node:child_process';
import { assert } from 'node:assert/strict';

// A simple test for the CLI entry point.
async function main() {
  const { stdout, stderr, exitCode } = spawn('node', ['bin/cli.js', '--help']);
  const helpText = stdout.toString();
