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
  return db.addColumn('users', 'password_reset_code', {
    type: 'string',
    notNull: false
  }).then(function() {
    return db.addColumn('users', 'password_reset_expires', {
      type: 'timestamp',
      notNull: false
    });
  });
};

exports.down = function(db) {
  return db.removeColumn('users', 'password_reset_expires').then(function() {
    return db.removeColumn('users', 'password_reset_code');
  });
};

exports._meta = {
  "version": 1
};
