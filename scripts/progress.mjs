#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_FILE = 'progress.md';
const DEFAULT_RECENT = 5;
const CACHE_DIR = path.join('.opencode', 'cache');
const CACHE_FILE = path.join(CACHE_DIR, 'progress-history.md');

function printUsage() {
  console.log(`Usage:
  node scripts/progress.mjs tail [count] [--file progress.md]
  node scripts/progress.mjs older [count] [--query "text"] [--index] [--all] [--refresh]

tail prints the most recent entries. older caches every entry before the
most recent count, then prints matching entries or an index of headings.`);
}

function parseEntries(text) {
  const pattern = /^###\s+\[[^\]]+\]\s+Progress\s+#\d+.*$/gm;
  let matches = [...text.matchAll(pattern)];

  if (matches.length === 0) {
    const fallback = /^###\s+.*$/gm;
    matches = [...text.matchAll(fallback)];
  }

  return matches.map((match, index) => ({
    heading: match[0].trim(),
    start: match.index,
    end: index + 1 < matches.length ? matches[index + 1].index : text.length,
  })).map((entry) => ({
    ...entry,
    body: text.slice(entry.start, entry.end).replace(/\n---\s*$/, '').trim(),
  }));
}

function readText(file) {
  return fs.readFileSync(file, 'utf8');
}

function writeCache(entries, sourceCount, latestHeading) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const header = [
    '# Progress History Cache',
    '',
    `Source: ${DEFAULT_FILE}`,
    `Generated: ${new Date().toISOString()}`,
    `SourceEntries: ${sourceCount}`,
    `SourceLatest: ${latestHeading}`,
    `Entries: ${entries.length}`,
    '',
  ].join('\n');
  fs.writeFileSync(CACHE_FILE, `${header}${entries.map((entry) => entry.body).join('\n\n')}\n`, 'utf8');
}

function cacheIsCurrent(sourceCount, latestHeading) {
  if (!fs.existsSync(CACHE_FILE)) {
    return false;
  }

  const cacheText = readText(CACHE_FILE);
  const sourceCountMatch = cacheText.match(/^SourceEntries:\s*(\d+)$/m);
  const latestMatch = cacheText.match(/^SourceLatest:\s*(.+)$/m);

  return Boolean(
    sourceCountMatch
      && latestMatch
      && Number(sourceCountMatch[1]) === sourceCount
      && latestMatch[1].trim() === latestHeading,
  );
}

function parseArgs(argv) {
  const options = {
    command: 'tail',
    count: DEFAULT_RECENT,
    query: '',
    indexOnly: false,
    all: false,
    refresh: false,
    file: DEFAULT_FILE,
  };

  const values = [...argv];
  if (values[0] === 'tail' || values[0] === 'older') {
    options.command = values.shift();
  }

  if (values[0] && /^\d+$/.test(values[0])) {
    options.count = Number(values.shift());
  }

  for (let i = 0; i < values.length; i += 1) {
    const value = values[i];
    if (value === '--file' && values[i + 1]) {
      options.file = values[i + 1];
      i += 1;
    } else if (value === '--query' && values[i + 1]) {
      options.query = values[i + 1];
      i += 1;
    } else if (value === '--index') {
      options.indexOnly = true;
    } else if (value === '--all') {
      options.all = true;
    } else if (value === '--refresh') {
      options.refresh = true;
    } else if (value === '--help' || value === '-h') {
      printUsage();
      process.exit(0);
    } else if (!value.startsWith('--') && options.file === DEFAULT_FILE) {
      options.file = value;
    }
  }

  return options;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const source = readText(options.file);
  const entries = parseEntries(source);

  if (entries.length === 0) {
    console.error(`No progress entries found in ${options.file}.`);
    process.exit(1);
  }

  if (options.command === 'tail') {
    const count = Math.min(Math.max(options.count, 1), entries.length);
    console.log(entries.slice(-count).map((entry) => entry.body).join('\n\n'));
    return;
  }

  const olderCount = Math.max(entries.length - options.count, 0);
  const recentStart = entries[olderCount]?.start ?? source.length;

  if (olderCount === 0) {
    console.log(`No entries older than the last ${options.count}.`);
    return;
  }

  let olderEntries;
  const latestHeading = entries[entries.length - 1].heading;
  if (!options.refresh && cacheIsCurrent(entries.length, latestHeading)) {
    olderEntries = parseEntries(readText(CACHE_FILE));
  } else {
    const olderText = source.slice(0, recentStart);
    olderEntries = parseEntries(olderText);
    writeCache(olderEntries, entries.length, latestHeading);
  }

  if (options.query) {
    const needle = options.query.toLowerCase();
    const matches = olderEntries.filter((entry) => entry.body.toLowerCase().includes(needle));
    if (matches.length === 0) {
      console.log(`No older entries match "${options.query}". Cache: ${CACHE_FILE}`);
      return;
    }
    console.log(matches.map((entry) => entry.body).join('\n\n'));
    console.log(`\nCache: ${CACHE_FILE} (${olderEntries.length} older entries)`);
    return;
  }

  if (options.all) {
    console.log(olderEntries.map((entry) => entry.body).join('\n\n'));
    console.log(`\nCache: ${CACHE_FILE}`);
    return;
  }

  console.log(olderEntries.map((entry) => entry.heading).join('\n'));
  console.log(`\nCache: ${CACHE_FILE} (${olderEntries.length} older entries)`);
}

main();
