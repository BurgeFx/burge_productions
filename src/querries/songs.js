import db from '../config/db/index.js';

// get songs by order of date created
export const getAllSongs = async () => {
  try {
    const songs = await db.any(
      'SELECT song_id, title, artist, description, duration, genre, cover_image_url, audio_url, release_date, created_at FROM songs ORDER BY created_at DESC'
    );
    return songs;
  } catch (error) {
    console.log('Database error in getAllSongs:', error.message, '- Code: 500');
    throw error;
  }
};

// get songs by id
export const getSongById = async (songId) => {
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
};

// get songs by genre
export const getSongsByGenre = async (genre) => {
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
};

// get songs by artist
export const getSongsByArtist = async (artist) => {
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
};

// get songs by tittle
export const searchSongsByTitle = async (title) => {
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
};

// get all songs in paginated mode
export const getSongsWithPagination = async (offset, limit) => {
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
};

// get all songs
export const getSongsCount = async () => {
  try {
    const result = await db.one(
      'SELECT COUNT(*) as total FROM songs'
    );
    return result.total;
  } catch (error) {
    console.log('Database error in getSongsCount:', error.message, '- Code: 500');
    throw error;
  }
};
