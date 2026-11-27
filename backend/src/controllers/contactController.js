import ContactMessage from '../models/ContactMessage.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_TOPICS = ['general', 'bulk', 'event'];

export const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, topic = 'general', message } = req.body || {};
  const fieldErrors = {};

  if (typeof name !== 'string' || name.trim().length < 2) {
    fieldErrors.name = 'Please enter your name (at least 2 characters)';
  } else if (name.trim().length > 100) {
    fieldErrors.name = 'Name cannot exceed 100 characters';
  }

  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    fieldErrors.email = 'Please enter a valid email address';
  }

  if (!ALLOWED_TOPICS.includes(topic)) {
    fieldErrors.topic = 'Topic must be general, bulk, or event';
  }

  if (typeof message !== 'string' || message.trim().length < 10) {
    fieldErrors.message = 'Please write at least 10 characters in your message';
  } else if (message.trim().length > 2000) {
    fieldErrors.message = 'Message cannot exceed 2000 characters';
  }

  if (Object.keys(fieldErrors).length > 0) {
    throw new ApiError(
      400,
      'Please fix the highlighted fields and try again.',
      fieldErrors
    );
  }

  const created = await ContactMessage.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    topic,
    message: message.trim(),
  });

  res.status(201).json({
    success: true,
    message: 'Thanks! We received your message and will reply within a day.',
    data: {
      id: created._id,
      name: created.name,
      email: created.email,
      topic: created.topic,
      createdAt: created.createdAt,
    },
  });
});

export const getContactMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find()
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  res.status(200).json({
    success: true,
    count: messages.length,
    data: messages,
  });
});
