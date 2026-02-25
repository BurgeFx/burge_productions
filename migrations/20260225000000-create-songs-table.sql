CREATE TABLE songs (
  song_id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  artist VARCHAR(255) NOT NULL,
  description TEXT,
  duration INTEGER,
  genre VARCHAR(100),
  cover_image_url VARCHAR(255),
  audio_url VARCHAR(255) NOT NULL,
  release_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);
