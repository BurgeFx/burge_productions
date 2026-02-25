import db from '../config/db/index.js';

/**
 * Song Model - Handles all song database operations
 */
const Song = {
  
  getAllSongs: async () => {
    try {
      const songs = await db.any(
        'SELECT song_id, title, artist, description, duration, genre, cover_image_url, audio_url, release_date, created_at FROM songs ORDER BY created_at DESC'
      );
      return songs;
    } catch (error) {
      console.log('Database error in getAllSongs:', error.message, '- Code: 500');
      throw error;
    }
  },

  // gets a single song by id
  getSongById: async (songId) => {
    try {
      const song = await db.oneOrNone(
        'SELECT song_id, title, artist, description, duration, genre, cover_image_url, audio_url, release_date, created_at FROM songs WHERE song_id = $1',
        [songId]
      );
      return song;
    } catch (error) {
      console.log('Database error in getSongById:', error.message, '- Code: 500');
      throw error;
    }
  },

  // gets songs by genre
  getSongsByGenre: async (genre) => {
    try {
      const songs = await db.any(
        'SELECT song_id, title, artist, description, duration, genre, cover_image_url, audio_url, release_date, created_at FROM songs WHERE genre = $1 ORDER BY created_at DESC',
        [genre]
      );
      return songs;
    } catch (error) {
      console.log('Database error in getSongsByGenre:', error.message, '- Code: 500');
      throw error;
    }
  },

//  get songs by artist
  getSongsByArtist: async (artist) => {
    try {
      const songs = await db.any(
        'SELECT song_id, title, artist, description, duration, genre, cover_image_url, audio_url, release_date, created_at FROM songs WHERE artist = $1 ORDER BY created_at DESC',
        [artist]
      );
      return songs;
    } catch (error) {
      console.log('Database error in getSongsByArtist:', error.message, '- Code: 500');
      throw error;
    }
  },

  // get songs by tittle
  searchSongsByTitle: async (title) => {
    try {
      const songs = await db.any(
        'SELECT song_id, title, artist, description, duration, genre, cover_image_url, audio_url, release_date, created_at FROM songs WHERE LOWER(title) LIKE LOWER($1) ORDER BY created_at DESC',
        [`%${title}%`]
      );
      return songs;
    } catch (error) {
      console.log('Database error in searchSongsByTitle:', error.message, '- Code: 500');
      throw error;
    }
  },

//  get all songs in paginated mode
  getSongsWithPagination: async (offset, limit) => {
    try {
      const songs = await db.any(
        'SELECT song_id, title, artist, description, duration, genre, cover_image_url, audio_url, release_date, created_at FROM songs ORDER BY created_at DESC LIMIT $1 OFFSET $2',
        [limit, offset]
      );
      return songs;
    } catch (error) {
      console.log('Database error in getSongsWithPagination:', error.message, '- Code: 500');
      throw error;
    }
  },

  // total cout of songs
  getSongsCount: async () => {
    try {
      const result = await db.one(
        'SELECT COUNT(*) as total FROM songs'
      );
      return result.total;
    } catch (error) {
      console.log('Database error in getSongsCount:', error.message, '- Code: 500');
      throw error;
    }
  }
};

export default Song;
