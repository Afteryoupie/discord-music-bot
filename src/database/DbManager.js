/**
 * DbManager.js
 * 
 * SQLite database manager for storing guild playback history.
 * Uses better-sqlite3 for performance and synchronous API.
 */

const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Ensure data directory exists
const DATA_DIR = path.join(__dirname, '..', '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'database.sqlite');
const db = new Database(DB_PATH);

// Initialize schema
function init() {
  console.log(`[Database] Initializing ${DB_PATH}...`);
  db.exec(`
    CREATE TABLE IF NOT EXISTS play_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      guild_id TEXT NOT NULL,
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      duration TEXT,
      requested_by_name TEXT,
      played_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_guild ON play_history(guild_id);
  `);
}

init();

// Cached prepared statements for high-throughput queries
const insertHistoryStmt = db.prepare(`
  INSERT INTO play_history (guild_id, title, url, duration, requested_by_name)
  VALUES (?, ?, ?, ?, ?)
`);

const getHistoryStmt = db.prepare(`
  SELECT * FROM play_history 
  WHERE guild_id = ? 
  ORDER BY played_at DESC 
  LIMIT ?
`);

const getRandomStmt = db.prepare(`
  SELECT * FROM play_history 
  WHERE guild_id = ? 
  ORDER BY RANDOM() 
  LIMIT 1
`);

/**
 * Record a song to history.
 */
function recordHistory(guildId, song) {
  try {
    insertHistoryStmt.run(
      guildId,
      song.title,
      song.url,
      song.duration || '?',
      song.requestedByName || song.requestedBy || 'Unknown'
    );
    console.log(`[Database] Recorded history for guild ${guildId}: ${song.title}`);
  } catch (error) {
    console.error('[Database Error] recordHistory failed:', error.message);
  }
}

/**
 * Get recent history for a guild.
 */
function getHistory(guildId, limit = 20) {
  try {
    return getHistoryStmt.all(guildId, limit);
  } catch (error) {
    console.error('[Database Error] getHistory failed:', error.message);
    return [];
  }
}

/**
 * Get a random song from guild history for Auto-play / Radio Mode fallback.
 */
function getRandomFromHistory(guildId) {
  try {
    return getRandomStmt.get(guildId) || null;
  } catch (error) {
    return null;
  }
}

module.exports = {
  recordHistory,
  getHistory,
  getRandomFromHistory,
};
