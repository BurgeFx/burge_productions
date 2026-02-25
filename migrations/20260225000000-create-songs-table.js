'use strict';

var dbm;
var type;
var seed;

exports.setup = function(options, seedLink) {
  dbm = options.dbmigrate;
  type = dbm.dataType;
  seed = seedLink;
};

exports.up = function(db) {
  return db.createTable('songs', {
    song_id: {
      type: 'int',
      autoIncrement: true,
      primaryKey: true
    },
    title: {
      type: 'string',
      length: 255,
      notNull: true
    },
    artist: {
      type: 'string',
      length: 255,
      notNull: true
    },
    description: {
      type: 'text'
    },
    duration: {
      type: 'int'
    },
    genre: {
      type: 'string',
      length: 100
    },
    cover_image_url: {
      type: 'string'
    },
    audio_url: {
      type: 'string',
      notNull: true
    },
    release_date: {
      type: 'date'
    },
    created_at: {
      type: 'timestamp',
      defaultValue: new String('CURRENT_TIMESTAMP'),
      notNull: true
    },
    updated_at: {
      type: 'timestamp',
      defaultValue: new String('CURRENT_TIMESTAMP'),
      notNull: true
    }
  });
};

exports.down = function(db) {
  return db.dropTable('songs');
};

exports._meta = {
  "version": 1
};
