const { PrismaClient } = require('@prisma/client');
const { Sequelize } = require('sequelize');
const mongoose = require('mongoose');
const prisma = new PrismaClient();



async function getUserByIdUnsafe(userId) {
  const sequelize = new Sequelize('sqlite::memory:');
  const query = `SELECT * FROM users WHERE id = ${userId}`;
  return await sequelize.query(query);
}


  
const getUserInfoUnsafe = async (userIds) => {
  const sequelize = new Sequelize('sqlite::memory:');

  for (const userId of userIds) {
    const query = `SELECT * FROM users WHERE id = ${userId}`;
    console.log(query);
    const user = await sequelize.query(query);
    console.log(user);
  }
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

async function getUsersSequelizeFor(userId) {
  
    const user = await User.findOne({ where: { id: userId } });
    console.log(user);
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
