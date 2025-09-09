const { v4: uuidv4 } = require('uuid');
const users = new Map();

const VALID_ACCESS_CODE = 'eethNe';

function register(req, res) {
  const { email, name, mobileNo, githubUsername, rollNo, accessCode } = req.body;

  // Validate required fields
  if (!email || !name || !rollNo || !accessCode) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Validate access code
  if (accessCode !== VALID_ACCESS_CODE) {
    return res.status(401).json({ error: 'Invalid access code' });
  }

  // Check if user already exists
  if (users.has(email)) {
    return res.status(409).json({ error: 'User already registered' });
  }

  // Generate unique client credentials
  const clientID = uuidv4();
  const clientSecret = uuidv4();

  // Store user data
  users.set(email, {
    email,
    name,
    mobileNo,
    githubUsername,
    rollNo,
    accessCode,
    clientID,
    clientSecret,
  });

  // Return registration response
  return res.status(201).json({
    email,
    name,
    rollNo,
    clientID,
    clientSecret,
  });
}

module.exports = { register, users };
