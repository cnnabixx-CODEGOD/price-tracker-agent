import { spawn } from 'node:child_process';
import { assert } from 'node:assert/strict';

// A simple test for the CLI entry point.
async function main() {
  const { stdout, stderr, exitCode } = spawn('node', ['bin/cli.js', '--help']);
  const helpText = stdout.toString();
  assert.ok(helpText.includes('--help'), 'Help should contain --help');
  assert.ok(exitCode === 0, 'exit code should be 0 for --help');

  // Test version command would be here.
  console.log('All basic CLI tests passed.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
