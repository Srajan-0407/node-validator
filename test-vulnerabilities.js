// Test file with security and performance issues
// Push this file to GitHub PR to test the scanner

const { PrismaClient } = require('@prisma/client');
const { Sequelize } = require('sequelize');
const mongoose = require('mongoose');
const prisma = new PrismaClient();

// ============================================
// SECURITY ISSUES
// ============================================

// 1. Hardcoded secrets
const API_KEY = "sk_live_51H2xxxxxxxxxxxxxxxxxxx";
const DATABASE_PASSWORD = "MyP@ssw0rd123!";
const JWT_SECRET = "super_secret_jwt_key_12345";

const config = {
  apiKey: "AIzaSyDxxxxxxxxxxxxxxxxx",
  password: "admin123",
  token: "ghp_xxxxxxxxxxxxxxxxxxxx",
  secret: "my_secret_value"
};
   
// 2. SQL Injection - Sequelize
async function getUserByIdUnsafe(userId) {
  const sequelize = new Sequelize('sqlite::memory:');
  const query = `SELECT * FROM users WHERE id = ${userId}`;
  const results = await sequelize.query(query);
  return results;
}

async function searchUsersUnsafe(searchTerm) {
  const sequelize = new Sequelize('sqlite::memory:');
  const sql = `SELECT * FROM users WHERE name LIKE '%${searchTerm}%'`;
  return await sequelize.query(sql);
}

// 3. SQL Injection - Prisma
async function rawQueryUnsafe(userId) {
  const result = await prisma.$queryRaw(`SELECT * FROM users WHERE id = ${userId}`);
  return result;
}

async function executeRawUnsafe(status) {
  await prisma.$executeRaw(`UPDATE users SET status = '${status}'`);
}

async function unsafeQueryRaw(email) {
  return await prisma.$queryRawUnsafe(`SELECT * FROM users WHERE email = '${email}'`);
}

// 4. Dangerous eval usage
function calculateExpression(userInput) {
  const result = eval(userInput);
  return result;
}

function createDynamicFunction(code) {
  const fn = new Function('x', code);
  return fn;
}

function scheduleCode(code) {
  setTimeout(code, 1000);
  setInterval(code, 5000);
}

// 5. Command Injection - child_process.exec
const { exec } = require('child_process');

function runCommand(userInput) {
  exec(`ls -la ${userInput}`, (error, stdout, stderr) => {
    console.log(stdout);
  });
}

function pingHost(hostname) {
  require('child_process').exec(`ping -c 4 ${hostname}`);
}

// 6. Command Injection - spawn with shell
const { spawn } = require('child_process');

function executeWithShell(command) {
  const child = spawn(command, [], { shell: true });
  return child;
}

// ============================================
// PERFORMANCE ISSUES - N+1 QUERIES
// ============================================

// 7. N+1 with Prisma - for loop
async function getUsersWithPostsPrismaFor(userIds) {
  for (const userId of userIds) {
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });
    console.log(user);
  }
}

async function getPostsPrismaFor(postIds) {
  for (let i = 0; i < postIds.length; i++) {
    const post = await prisma.post.findFirst({
      where: { id: postIds[i] }
    });
    console.log(post);
  }
}

// 8. N+1 with Prisma - forEach
async function getUsersWithPostsPrismaForEach(userIds) {
  userIds.forEach(async (userId) => {
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });
    console.log(user);
  });
}

// 9. N+1 with Prisma - map
async function getUserDataPrismaMap(userIds) {
  return userIds.map(async (userId) => {
    const user = await prisma.user.findFirst({
      where: { id: userId }
    });
    return user;
  });
}

// 10. N+1 with Sequelize - for loop
const User = require('./models/User');

async function getUsersSequelizeFor(userIds) {
  for (const userId of userIds) {
    const user = await User.findOne({
      where: { id: userId }
    });
    console.log(user);
  }
}

async function getUsersByPkSequelize(userIds) {
  for (const id of userIds) {
    const user = await User.findByPk(id);
    console.log(user);
  }
}

// 11. N+1 with Sequelize - forEach
async function getUsersSequelizeForEach(userIds) {
  userIds.forEach(async (userId) => {
    const user = await User.findOne({
      where: { id: userId }
    });
    console.log(user);
  });
}

// 12. N+1 with Sequelize - map
async function getUsersSequelizeMap(userIds) {
  return userIds.map(async (userId) => {
    return await User.findByPk(userId);
  });
}

// 13. N+1 with Mongoose - for loop
const UserModel = mongoose.model('User');

async function getUsersMongooseFor(userIds) {
  for (const userId of userIds) {
    const user = await UserModel.findOne({ _id: userId });
    console.log(user);
  }
}

async function getUsersByIdMongoose(userIds) {
  for (const id of userIds) {
    const user = await UserModel.findById(id);
    console.log(user);
  }
}

// 14. N+1 with Mongoose - forEach
async function getUsersMongooseForEach(userIds) {
  userIds.forEach(async (userId) => {
    const user = await UserModel.findOne({ _id: userId });
    console.log(user);
  });
}

// 15. N+1 with Mongoose - map
async function getUsersMongooseMap(userIds) {
  return userIds.map(async (userId) => {
    return await UserModel.findById(userId);
  });
}

// Export for testing
module.exports = {
  getUserByIdUnsafe,
  rawQueryUnsafe,
  calculateExpression,
  runCommand,
  getUsersWithPostsPrismaFor,
  getUsersSequelizeFor,
  getUsersMongooseFor
};
