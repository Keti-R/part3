import argon2 from "@node-rs/argon2";
import { afterAll, beforeAll, beforeEach, describe, expect, test } from "vitest";
import { PasswordService, PostgresUserDao } from "../src/untestable4.mjs";

class InMemoryUserDao {
  users = new Map();
  saveCalls = 0;

  async getById(userId) {
    const u = this.users.get(userId);
    return u ? { ...u } : null;
  }
  async save(user) {
    this.saveCalls++;
    this.users.set(user.userId, { ...user });
  }
}

describe("PasswordService (unit, in-memory DAO)", () => {
  let dao, service;

  beforeEach(async () => {
    dao = new InMemoryUserDao();
    await dao.save({ userId: 1, passwordHash: argon2.hashSync("old-pw") });
    dao.saveCalls = 0;
    service = new PasswordService(dao);
  });

  test("changes the password when the old one is correct", async () => {
    await service.changePassword(1, "old-pw", "new-pw");

    const { passwordHash } = await dao.getById(1);
    expect(argon2.verifySync(passwordHash, "new-pw")).toBe(true);
    expect(argon2.verifySync(passwordHash, "old-pw")).toBe(false);
  });

  test("rejects a wrong old password and does not save", async () => {
    await expect(service.changePassword(1, "nope", "new-pw")).rejects.toThrow(
      "wrong old password"
    );
    expect(dao.saveCalls).toBe(0);
    const { passwordHash } = await dao.getById(1);
    expect(argon2.verifySync(passwordHash, "old-pw")).toBe(true);
  });

  test("rejects an unknown user", async () => {
    await expect(service.changePassword(999, "x", "y")).rejects.toThrow(
      "user not found"
    );
  });
});

describe("PostgresUserDao (integration)", () => {
  let dao;

  beforeAll(async () => {
    dao = new PostgresUserDao();
    await dao.db.query(`
      create table if not exists users (
        user_id integer primary key,
        password_hash varchar(100) not null
      )`);
  });

  beforeEach(async () => {
    await dao.db.query("truncate table users");
  });

  afterAll(async () => {
    await dao.close();
  });

  test("getById returns null for a missing user", async () => {
    expect(await dao.getById(1)).toBeNull();
  });

  test("save inserts a new user, getById reads it back", async () => {
    await dao.save({ userId: 1, passwordHash: "hash-1" });
    expect(await dao.getById(1)).toEqual({ userId: 1, passwordHash: "hash-1" });
  });

  test("save inserts a new user, getById reads it back", async () => {
    await dao.save({ userId: 1, passwordHash: "hash-1" });
    expect(await dao.getById(1)).toEqual({ userId: 1, passwordHash: "hash-1" });
  });



  test("save on an existing user updates the hash", async () => {
    await dao.save({ userId: 1, passwordHash: "hash-1" });
    await dao.save({ userId: 1, passwordHash: "hash-2" });
    await dao.save({ userId: 1, passwordHash: "hash-3" });

    expect(await dao.getById(1)).toEqual({ userId: 1, passwordHash: "hash-3" });
    const { rows } = await dao.db.query("select count(*)::int as n from users");
    expect(rows[0].n).toBe(1);
  });
});