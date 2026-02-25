import Song from '../models/Song.js';
import { paginationOffsetLimit, paginationTotalPages } from '../utils/utils.helper.js';

/**
 * Get all songs
 * Public endpoint - accessible to unregistered users
 */
export const getAllSongsController = async (req, res) => {
  try {
    const songs = await Song.getAllSongs();
    
    return res.status(200).json({
      status: 'success',
      code: 200,
      message: 'Songs retrieved successfully',
      data: songs,
      count: songs.length
    });
  } catch (error) {
    console.log('Database error while fetching all songs:', error.message, '- Code: 500');
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: error.message
    });
  }
};

/**
 * Get a single song by ID
 * Public endpoint - accessible to unregistered users
 */
export const getSongByIdController = async (req, res) => {
  try {
    const { songId } = req.params;

    if (!songId) {
      console.log('Validation error: Song ID is required - Code: 400');
      return res.status(400).json({
        status: 'error',
        code: 400,
        message: 'Song ID is required'
      });
    }

    const song = await Song.getSongById(parseInt(songId));

    if (!song) {
      console.log('Not found: Song with ID', songId, 'not found - Code: 404');
      return res.status(404).json({
        status: 'error',
        code: 404,
        message: 'Song not found'
      });
    }

    return res.status(200).json({
      status: 'success',
      code: 200,
      message: 'Song retrieved successfully',
      data: song
    });
  } catch (error) {
    console.log('Database error while fetching song by ID:', error.message, '- Code: 500');
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: error.message
    });
  }
};

/**
 * Get songs by genre
 * Public endpoint - accessible to unregistered users
 */
export const getSongsByGenreController = async (req, res) => {
  try {
    const { genre } = req.query;

    if (!genre) {
      console.log('Validation error: Genre query parameter is required - Code: 400');
      return res.status(400).json({
        status: 'error',
        code: 400,
        message: 'Genre is required'
      });
    }

    const songs = await Song.getSongsByGenre(genre);

    return res.status(200).json({
      status: 'success',
      code: 200,
      message: `Songs for genre "${genre}" retrieved successfully`,
      data: songs,
      count: songs.length
    });
  } catch (error) {
    console.log('Database error while fetching songs by genre:', error.message, '- Code: 500');
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: error.message
    });
  }
};

/**
 * Get songs by artist
 * Public endpoint - accessible to unregistered users
 */
export const getSongsByArtistController = async (req, res) => {
  try {
    const { artist } = req.query;

    if (!artist) {
      console.log('Validation error: Artist query parameter is required - Code: 400');
      return res.status(400).json({
        status: 'error',
        code: 400,
        message: 'Artist name is required'
      });
    }

    const songs = await Song.getSongsByArtist(artist);

    return res.status(200).json({
      status: 'success',
      code: 200,
      message: `Songs by "${artist}" retrieved successfully`,
      data: songs,
      count: songs.length
    });
  } catch (error) {
    console.log('Database error while fetching songs by artist:', error.message, '- Code: 500');
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: error.message
    });
  }
};

// search songs from unregister user
export const searchSongsByTitleController = async (req, res) => {
  try {
    const { title } = req.query;

    if (!title || title.trim() === '') {
      console.log('Validation error: Song title query parameter is required for search - Code: 400');
      return res.status(400).json({
        status: 'error',
        code: 400,
        message: 'Song title is required for search'
      });
    }

    const songs = await Song.searchSongsByTitle(title.trim());

    return res.status(200).json({
      status: 'success',
      code: 200,
      message: `Songs matching "${title}" retrieved successfully`,
      data: songs,
      count: songs.length
    });
  } catch (error) {
    console.log('Database error while searching songs by title:', error.message, '- Code: 500');
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: error.message
    });
  }
};

// get all songs for registered user
export const getAllSongsWithPaginationController = async (req, res) => {
  try {
    // Get pagination parameters from query string
    const { page = 1, per_page = 10 } = req.query;

    // Get total count of songs
    const totalCount = await Song.getSongsCount();

    // Get songs for the current page
    const songs = await Song.getSongsWithPagination(offset, limit);

    if (songs.length === 0 && parseInt(page) > 1) {
      console.log('Not found: Page', page, 'does not exist - Code: 404');
      return res.status(404).json({
        status: 'error',
        code: 404,
        message: 'Page not found'
      });
    }

    // Calculate total pages
    const totalPages = paginationTotalPages(totalCount, limit);

    return res.status(200).json({
      status: 'success',
      code: 200,
      message: 'Songs retrieved successfully',
      data: songs,
      pagination: {
        current_page: parseInt(page),
        per_page: limit,
        total_songs: totalCount,
        total_pages: totalPages,
        has_next: parseInt(page) < totalPages,
        has_previous: parseInt(page) > 1
      }
    });
  } catch (error) {
    console.log('Database error while fetching paginated songs:', error.message, '- Code: 500');
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: error.message
    });
  }
};

// get song details by id
export const getSongDetailsController = async (req, res) => {
  try {
    const { songId } = req.params;
    const userId = req.user?.user_id;

    if (!songId) {
      console.log('Validation error: Song ID is required - Code: 400');
      return res.status(400).json({
        status: 'error',
        code: 400,
        message: 'Song ID is required'
      });
    }

    if (!userId) {
      console.log('Authentication error in getSongDetailsController: User ID not found in token - Code: 401');
      return res.status(401).json({
        status: 'error',
        code: 401,
        message: 'User authentication required'
      });
    }

    const song = await Song.getSongById(parseInt(songId));

    if (!song) {
      console.log('Not found: Song with ID', songId, 'not found - Code: 404');
      return res.status(404).json({
        status: 'error',
        code: 404,
        message: 'Song not found'
      });
    }

    return res.status(200).json({
      status: 'success',
      code: 200,
      message: 'Song details retrieved successfully',
      data: {
        song_id: song.song_id,
        title: song.title,
        artist: song.artist,
        description: song.description,
        duration: song.duration,
        genre: song.genre,
        cover_image_url: song.cover_image_url,
        audio_url: song.audio_url,
        release_date: song.release_date,
        created_at: song.created_at,
        accessed_by_user_id: userId
      }
    });
  } catch (error) {
    console.log('Database error while fetching song details:', error.message, '- Code: 500');
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: error.message
    });
  }
};
