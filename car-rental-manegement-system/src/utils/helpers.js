export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function calculateRentalDays(pickupDate, returnDate) {
  if (!pickupDate || !returnDate) return 0;
  const diff = new Date(returnDate) - new Date(pickupDate);
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function calculateTotalPrice(pricePerDay, days) {
  return pricePerDay * days;
}

export function getStatusColor(status) {
  const map = {
    CONFIRMED: 'text-green-400 bg-green-400/10',
    PENDING: 'text-yellow-400 bg-yellow-400/10',
    CANCELLED: 'text-red-400 bg-red-400/10',
    COMPLETED: 'text-blue-400 bg-blue-400/10',
  };
  return map[status] || 'text-gray-400 bg-gray-400/10';
}

export function truncate(str, length = 80) {
  if (!str) return '';
  return str.length > length ? str.slice(0, length) + '...' : str;
}
