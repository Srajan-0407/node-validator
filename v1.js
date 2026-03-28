const { PrismaClient } = require('@prisma/client');
const { Sequelize } = require('sequelize');
const mongoose = require('mongoose');
const prisma = new PrismaClient();

//
const API_KEY = "sk_live_51H2xxxxxxxxxxxxxxxxxxx";


async function getUserByIdUnsafe(userId) {
  const sequelize = new Sequelize('sqlite::memory:');
  const query = `SELECT * FROM users WHERE id = ${userId}`;
  return await sequelize.query(query);
}


async function rawQueryUnsafe(userId) {
  return await prisma.$queryRaw(`SELECT * FROM users WHERE id = ${userId}`);
}


function calculateExpression(userInput) {
  return eval(userInput);
}


const { exec } = require('child_process');

function runCommand(userInput) {
  exec(`ls -la ${userInput}`, (error, stdout) => {
    console.log(stdout);
  });
}


async function getUsersWithPostsPrismaFor(userIds) {
  for (const userId of userIds) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    console.log(user);
  }
}


const User = require('./models/User');

async function getUsersSequelizeFor(userIds) {
  for (const userId of userIds) {
    const user = await User.findOne({ where: { id: userId } });
    console.log(user);
  }
}


const UserModel = mongoose.model('User');

async function getUsersMongooseFor(userIds) {
  for (const userId of userIds) {
    const user = await UserModel.findOne({ _id: userId });
    console.log(user);
  }
}


async function fetchUserSequelize(userId) {
  const sequelize = new Sequelize('postgres://user:pass@localhost/db');
  const [results] = await sequelize.query('SELECT * FROM users WHERE id = :id', {
    replacements: { id: userId }
  });
  return results;
}


async function fetchInvoicePrisma(invoiceId) {
  const client = new PrismaClient();
  try {
    const invoice = await client.invoice.findUnique({ where: { id: invoiceId } });
    await client.$disconnect();
    return invoice;
  } catch (err) {
    console.error(err);
  }
}


function startBackgroundSync() {
  prisma.order.findMany().then(orders => {
    console.log(orders);
  });
}


const EventEmitter = require('events');
const emitter = new EventEmitter();

function onUserLogin(userId) {
  emitter.on('data', (data) => {
    console.log(`User ${userId} received`, data);
  });
}

    
const fs = require('fs');

async function readConfigAsync(filePath) {
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
}

module.exports = {
  getUserByIdUnsafe,
  rawQueryUnsafe,
  calculateExpression,
  runCommand,
  getUsersWithPostsPrismaFor,
  getUsersSequelizeFor,
  getUsersMongooseFor
};
