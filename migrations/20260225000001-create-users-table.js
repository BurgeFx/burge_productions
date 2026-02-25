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
  return db.createTable('users', {
    user_id: {
      type: 'int',
      autoIncrement: true,
      primaryKey: true
    },
    email: {
      type: 'string',
      length: 255,
      notNull: true,
      unique: true
    },
    username: {
      type: 'string',
      length: 100,
      notNull: true,
      unique: true
    },
    full_name: {
      type: 'string',
      length: 255,
      notNull: true
    },
    password: {
      type: 'string',
      notNull: true
    },
    is_verified: {
      type: 'boolean',
      defaultValue: false,
      notNull: true
    },
    verification_code: {
      type: 'string'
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
  return db.dropTable('users');
};

exports._meta = {
  "version": 1
};
