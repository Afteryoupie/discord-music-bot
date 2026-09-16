/**
 * playlistHelper.js
 * 
 * Extracts video URLs and titles from a YouTube playlist URL.
 * Uses yt-dlp --flat-playlist for fast extraction without downloading metadata for every video.
 */

const { execFile } = require('child_process');
const path = require('path');

const YTDLP_PATH = process.env.YTDLP_PATH || 'yt-dlp';
const YTDLP_CACHE = path.join(__dirname, '..', '..', '.ytdlp-cache');

/**
 * Fetch all items in a playlist.
 * @param {string} playlistUrl 
 * @returns {Promise<Array<{title: string, url: string}>>}
 */
function fetchPlaylist(playlistUrl) {
  return new Promise((resolve) => {
    const args = [
      '--no-warnings',
      '--cache-dir', YTDLP_CACHE,
      '--flat-playlist',
      '--print', '%(title)s|%(id)s',
      playlistUrl,
    ];

    console.log(`[Playlist] Extracting: ${playlistUrl}`);

    execFile(YTDLP_PATH, args, { timeout: 60000, maxBuffer: 10 * 1024 * 1024 }, (err, stdout, stderr) => {
      if (err) {
        if (stderr && stderr.trim()) console.error('[Playlist Error]', stderr.trim());
        return resolve([]);
      }

      const songs = stdout.trim().split('\n')
        .map(line => {
          const parts = line.split('|');
          return parts.length >= 2 ? { title: parts[0], url: `https://www.youtube.com/watch?v=${parts[1]}` } : null;
        })
        .filter(Boolean);

      console.log(`[Playlist] Found ${songs.length} songs`);
      resolve(songs);
    });
  });
}

/**
 * Check if a URL is a YouTube playlist.
 */
function isPlaylist(url) {
  return url.includes('list=') && !url.includes('index=');
}

module.exports = {
  fetchPlaylist,
  isPlaylist
};
