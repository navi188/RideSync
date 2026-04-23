import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { sanitizeUser } from '../utils/sanitizeUser.js';

function normalizeEmail(email = '') {
  return email.trim().toLowerCase();
}

export async function register(request, response) {
  try {
    const { name, email, password, city = '', role } = request.body;

    if (!name || !email || !password || !role) {
      return response.status(400).json({ message: 'Name, email, password, and role are required.' });
    }

    if (!['rider', 'driver'].includes(role)) {
      return response.status(400).json({ message: 'Role must be rider or driver.' });
    }

    const normalizedEmail = normalizeEmail(email);
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return response.status(409).json({ message: 'An account with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      city: city.trim(),
      role,
    });

    const token = generateToken(user._id.toString());

    return response.status(201).json({
      message: 'Account created successfully.',
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    return response.status(500).json({ message: 'Unable to create account right now.' });
  }
}

export async function login(request, response) {
  try {
    const { email, password } = request.body;

    if (!email || !password) {
      return response.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: normalizeEmail(email) });

    if (!user) {
      return response.status(401).json({ message: 'Invalid email or password.' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return response.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = generateToken(user._id.toString());

    return response.status(200).json({
      message: 'Login successful.',
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    return response.status(500).json({ message: 'Unable to login right now.' });
  }
}

export async function getCurrentUser(request, response) {
  return response.status(200).json({
    user: sanitizeUser(request.user),
  });
}
