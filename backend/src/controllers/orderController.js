import MenuItem from '../models/MenuItem.js';
import OrderEnquiry from '../models/OrderEnquiry.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function generateReferenceCode() {
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  const randPart = Math.floor(100 + Math.random() * 900);
  return `MT-${timePart}${randPart}`;
}

export const createOrderEnquiry = asyncHandler(async (req, res) => {
  const {
    customerName,
    customerPhone,
    customerEmail = '',
    pickupType = 'counter',
    bringOwnFlask = false,
    notes = '',
    items,
  } = req.body || {};

  if (typeof customerName !== 'string' || customerName.trim().length < 2) {
    throw new ApiError(400, 'Customer name must be at least 2 characters.');
  }

  if (
    typeof customerPhone !== 'string' ||
    customerPhone.trim().length < 8 ||
    !/\d{6,}/.test(customerPhone.replace(/[\s\-+()]/g, ''))
  ) {
    throw new ApiError(400, 'Please provide a valid phone number.');
  }

  const trimmedEmail =
    typeof customerEmail === 'string' ? customerEmail.trim().toLowerCase() : '';
  if (trimmedEmail && !EMAIL_REGEX.test(trimmedEmail)) {
    throw new ApiError(400, 'Please provide a valid email address.');
  }

  if (!Array.isArray(items) || items.length === 0) {
    throw new ApiError(400, 'Your order enquiry must include at least one item.');
  }

  const resolvedItems = [];
  for (const entry of items) {
    const qty = Number(entry.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 100) {
      throw new ApiError(400, 'Item quantity must be between 1 and 100.');
    }

    let dbItem = null;
    if (entry.menuItemId) {
      dbItem = await MenuItem.findOne({
        _id: entry.menuItemId,
        available: true,
      }).lean();
    }
    if (!dbItem && entry.name) {
      dbItem = await MenuItem.findOne({
        name: entry.name,
        available: true,
      }).lean();
    }

    if (!dbItem) {
      throw new ApiError(
        400,
        `Menu item "${entry.name || entry.menuItemId}" could not be found.`
      );
    }

    resolvedItems.push({
      menuItem: dbItem._id,
      name: dbItem.name,
      price: dbItem.price,
      quantity: qty,
    });
  }

  const subtotalAmount = resolvedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountAmount = bringOwnFlask ? 5 : 0;
  const totalAmount = Math.max(0, subtotalAmount - discountAmount);

  const created = await OrderEnquiry.create({
    referenceCode: generateReferenceCode(),
    customerName: customerName.trim(),
    customerPhone: customerPhone.trim(),
    customerEmail: trimmedEmail,
    pickupType: ['counter', 'flask', 'catering'].includes(pickupType)
      ? pickupType
      : 'counter',
    bringOwnFlask: Boolean(bringOwnFlask),
    discountAmount,
    subtotalAmount,
    totalAmount,
    items: resolvedItems,
    notes: typeof notes === 'string' ? notes.trim() : '',
  });

  res.status(201).json({
    success: true,
    message: 'Custom order enquiry received.',
    data: {
      id: created._id,
      referenceCode: created.referenceCode,
      customerName: created.customerName,
      subtotalAmount: created.subtotalAmount,
      discountAmount: created.discountAmount,
      totalAmount: created.totalAmount,
      status: created.status,
      createdAt: created.createdAt,
    },
  });
});
