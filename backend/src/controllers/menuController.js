import MenuItem from '../models/MenuItem.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

const ALLOWED_CATEGORIES = ['chai', 'cold', 'snacks'];

export const getMenuItems = asyncHandler(async (req, res) => {
  const { category, featured, search } = req.query;
  const filter = { available: true };

  if (category && category !== 'all') {
    if (!ALLOWED_CATEGORIES.includes(category)) {
      throw new ApiError(
        400,
        `Invalid category "${category}". Allowed values: ${ALLOWED_CATEGORIES.join(', ')}`
      );
    }
    filter.category = category;
  }

  if (featured === 'true') {
    filter.isFeatured = true;
  }

  if (search && typeof search === 'string' && search.trim()) {
    const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { name: { $regex: escaped, $options: 'i' } },
      { description: { $regex: escaped, $options: 'i' } },
    ];
  }

  const sortCriteria =
    featured === 'true'
      ? { featuredOrder: 1, sortOrder: 1 }
      : { sortOrder: 1, name: 1 };

  const items = await MenuItem.find(filter).sort(sortCriteria).lean();

  res.status(200).json({
    success: true,
    count: items.length,
    data: items,
  });
});

export const getMenuItemById = asyncHandler(async (req, res) => {
  const item = await MenuItem.findById(req.params.id).lean();
  if (!item) {
    throw new ApiError(404, 'Menu item not found');
  }

  res.status(200).json({
    success: true,
    data: item,
  });
});
