/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable("companies", {
    id: {
      type: "UUID",
      primaryKey: true,
      default: pgm.func("uuid_generate_v4()"),
    },
    user_id: {
      type: "UUID",
      notNull: true,
      references: '"users"',
      onDelete: "CASCADE",
    },
    name: {
      type: "VARCHAR(255)",
      notNull: true,
      unique: true,
    },
    location: {
      type: "VARCHAR(255)",
      notNull: true,
    },
    description: {
      type: "TEXT",
    },
    website: {
      type: "VARCHAR(255)",
    },
    created_at: {
      type: "TIMESTAMP",
      default: pgm.func("NOW()"),
    },
    updated_at: {
      type: "TIMESTAMP",
      default: pgm.func("NOW()"),
    },
  });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable("companies");
};
