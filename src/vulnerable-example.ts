// --- BAD TYPESCRIPT FILE FOR SONAR TESTING ---

// Hardcoded credentials (Security Hotspot)
const DB_PASSWORD = '123456';
const API_KEY = 'my-secret-api-key';

// Unused variable (Code Smell)
let unusedCounter = 0;

// Dangerous function: SQL Injection
function insecureLogin(username: string, password: string) {
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  console.log('Running query: ', query);
  // fake return
  return false;
}

// Function with too many responsibilities (Code Smell)
function processUser(user: any) {
  console.log('Processing user...');
  user.lastLogin = new Date();

  // Duplicate logic
  if (user.role === 'admin') {
    console.log('Admin logged in');
  }
  if (user.role === 'admin') {
    console.log('Admin logged in again');
  }

  return user.lastLogin;
}

// Deprecated API usage
// @ts-ignore
const result = new Buffer('test');

// Ignoring errors intentionally (Bug)
try {
  JSON.parse('{invalid-json');
} catch (e) {}

// Infinite loop (Bug)
function endlessLoop() {
  while (true) {
    console.log('looping...');
  }
}

// Calling without await (Bug)
async function fetchData() {
  return new Promise((resolve) => setTimeout(() => resolve('done'), 2000));
}

function runTask() {
  fetchData(); // Missing 'await'
  console.log('Task finished prematurely');
}

// Unreachable code (Code Smell)
function testReturn() {
  return 10;
  console.log('This will never run');
}

// Weak hashing (Security Hotspot)
const crypto = require('crypto');
function hashPassword(password: string) {
  return crypto.createHash('md5').update(password).digest('hex');
}

export { insecureLogin, processUser, hashPassword, endlessLoop, runTask };
