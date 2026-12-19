import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// Exercise the files Vite ships. The loader tests use mock responses by design.
const data = name => JSON.parse(readFileSync(new URL(`../public/data/${name}.json`, import.meta.url), 'utf8'))
const decades = Array.from({ length: 11 }, (_, i) => 1920 + i * 10)

test('timeline covers each captioned decade with shares between zero and one', () => {
  const rows = data('timeline').decades
  assert.deepEqual(rows.map(row => row.decade), decades)
  for (const row of rows) {
    for (const field of ['happy', 'sad', 'energetic', 'danceable', 'minor_share', 'electric']) {
      const value = row[field]
      assert.ok(Number.isFinite(value) && value >= 0 && value <= 1, `${row.decade} ${field}`)
    }
    // Each share is rounded independently to three decimal places by the exporter.
    assert.ok(Math.abs(row.happy + row.sad - 1) <= 0.001 + Number.EPSILON, `${row.decade} complementary shares`)
  }
})

test('each journey has three distinct Spotify-format track IDs and labels per decade', () => {
  const tracks = data('tracks')
  for (const journey of ['mood', 'beat', 'sad', 'intensity']) {
    for (const decade of decades) {
      const songs = tracks[journey]?.[decade]
      const label = `${journey} ${decade}`
      assert.equal(songs?.length, 3, label)
      assert.equal(new Set(songs.map(song => song.id)).size, 3, label)
      for (const song of songs) {
        assert.match(song.id, /^[a-zA-Z0-9]{22}$/, label)
        assert.match(song.name, /\S/, label)
        assert.match(song.artist, /\S/, label)
      }
    }
  }
})

test('world chart has ordered years, numeric series and explicit gaps', () => {
  const rows = data('world')
  const series = ['valence', 'misery', 'sentiment']
  for (const key of series) assert.ok(rows.some(row => Number.isFinite(row[key])), key)
  for (const [i, row] of rows.entries()) {
    assert.ok(Number.isInteger(row.year) && (!i || row.year > rows[i - 1].year), `row ${i}`)
    for (const key of series) {
      assert.ok(row[key] === null || Number.isFinite(row[key]), `${row.year} ${key}`)
    }
  }
})
