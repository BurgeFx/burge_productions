import express from 'express';
import {
  getAllSongsController,
  getSongByIdController,
  getSongsByGenreController,
  getSongsByArtistController,
  searchSongsByTitleController,
  getAllSongsWithPaginationController,
  getSongDetailsController
} from '../controllers/songs.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

// get songs by most recent
router.get('/recentsong', getAllSongsController);

// get songs by genre
router.get('/search/by-genre', getSongsByGenreController);

// /get sngs by artist
router.get('/search/by-artist', getSongsByArtistController);

// get song by tittle
router.get('/search/by-title', searchSongsByTitleController);

// get all songs
router.get('/paginated', verifyToken, getAllSongsWithPaginationController);

// get songs by details
router.get('/details/:songId', verifyToken, getSongDetailsController);

// get a single song by id
router.get('/:songId', getSongByIdController);

export default router;
