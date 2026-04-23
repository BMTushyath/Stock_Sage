const bcrypt = require('bcryptjs');
const { getDB } = require('../db/database');
const { createAccessToken } = require('../middleware/auth');

class AuthService {
  static async signup(userData) {
    const db = getDB();
    const { full_name, email, password } = userData;

    const existingUser = await db.collection('users').findOne({ email });
    if (existingUser) {
      throw new Error('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.collection('users').insertOne({
      full_name,
      email,
      password: hashedPassword,
      created_at: new Date(),
    });

    return result;
  }

  static async login(email, password) {
    const db = getDB();

    const user = await db.collection('users').findOne({ email });
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    const accessToken = createAccessToken({
      sub: user._id.toString(),
      email: user.email,
    });

    return {
      access_token: accessToken,
      token_type: 'bearer',
      user: {
        id: user._id.toString(),
        email: user.email,
        full_name: user.full_name,
      },
    };
  }
}

module.exports = AuthService;
