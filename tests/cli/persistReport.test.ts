import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { runCli } from '../../src/cli/main';
import { fixturePopulationsFromSerialized, type SerializedReport } from '../../src/core/serialize';
import { comparePopulations, fixturePopulations, loadFixture, object, repository } from '../../scripts/eval-lib';

describe('D01 persisted report read-back', () => {
  it('runs the shipped CLI, reloads the written report, and matches the dev oracle totals', async () => {
    const { expected } = await loadFixture(repository, 'dev', 'D01');
    const dir = await mkdtemp(join(tmpdir(), 's22-d01-persist-'));
    const out = join(dir, 'report.json');
    try {
      const code = await runCli([
        '--claude', join(repository, 'fixtures', 'dev', 'D01', 'logs', 'claude'),
        '--tz', 'UTC',
        '--prices', join(repository, 'fixtures', 'prices.test.json'),
        '--format', 'json',
        '--out', out,
      ], { defaults: { timezone: 'UTC' } });
      expect(code).toBe(0);
      const reloaded = JSON.parse(await readFile(out, 'utf8')) as SerializedReport;
      const actual = fixturePopulationsFromSerialized(reloaded);
      expect(comparePopulations(fixturePopulations(expected), actual)).toEqual([]);
      expect(reloaded.tokens.input).toBe(object(expected.tokens).input);
      expect(reloaded.tokens.output).toBe(object(expected.tokens).output);
      expect(reloaded.cost.knownPico).toBe(object(expected.cost).knownPico);
      expect(reloaded.events.total).toBe(object(expected.events).total);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
});
