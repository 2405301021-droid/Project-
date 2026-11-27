import Testimonial from '../models/Testimonial.js';
import { asyncHandler } from '../middleware/errorHandler.js';

export const getTestimonials = asyncHandler(async (req, res) => {
  const testimonials = await Testimonial.find().sort({ sortOrder: 1 }).lean();

  res.status(200).json({
    success: true,
    count: testimonials.length,
    data: testimonials,
  });
});
