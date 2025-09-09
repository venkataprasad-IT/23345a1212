const { users } = require('./registerC');
const { generateToken } = require('../utils/tokenUtils');

const VALID_ACCESS_CODE = 'eethNe';

function authenticate(req, res) {
  const { email, name, rollNo, accessCode, clientID, clientSecret } = req.body;

  // Validate required fields
  if (!email || !name || !rollNo || !accessCode || !clientID || !clientSecret) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Validate access code
  if (accessCode !== VALID_ACCESS_CODE) {
    return res.status(401).json({ error: 'Invalid access code' });
  }

  // Check if user exists
  const user = users.get(email);
  if (!user) {
    return res.status(404).json({ error: 'User not registered' });
  }

  // Validate user credentials
  if (
    user.name !== name ||
    user.rollNo !== rollNo ||
    user.accessCode !== accessCode ||
    user.clientID !== clientID ||
    user.clientSecret !== clientSecret
  ) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Generate authentication token
  const token = generateToken({ email, clientID });

  // Return authentication response matching API format
  return res.status(200).json({
    token_type: 'Bearer',
    access_token: token,
    expires_in: 3600,
  });
}

module.exports = { authenticate };
