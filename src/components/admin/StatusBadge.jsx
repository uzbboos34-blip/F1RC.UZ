const statusConfig = {
  // Booking statuses
  PENDING: { label: 'Kutilmoqda', bg: 'bg-yellow-500/15', text: 'text-yellow-400', dot: 'bg-yellow-400' },
  CONFIRMED: { label: 'Tasdiqlandi', bg: 'bg-green-500/15', text: 'text-green-400', dot: 'bg-green-400' },
  CHECKED_IN: { label: 'Check-In', bg: 'bg-blue-500/15', text: 'text-blue-400', dot: 'bg-blue-400' },
  COMPLETED: { label: 'Tugadi', bg: 'bg-gray-500/15', text: 'text-gray-400', dot: 'bg-gray-400' },
  CANCELLED: { label: 'Bekor', bg: 'bg-red-500/15', text: 'text-red-400', dot: 'bg-red-400' },
  NO_SHOW: { label: "Kelmadi", bg: 'bg-orange-500/15', text: 'text-orange-400', dot: 'bg-orange-400' },
  // Event statuses
  DRAFT: { label: 'Tayyorlanmoqda', bg: 'bg-gray-500/15', text: 'text-gray-400', dot: 'bg-gray-400' },
  UPCOMING: { label: 'Rejalashgan', bg: 'bg-blue-500/15', text: 'text-blue-400', dot: 'bg-blue-400' },
  ACTIVE: { label: 'Faol', bg: 'bg-green-500/15', text: 'text-green-400', dot: 'bg-green-400 animate-pulse' },
  FINISHED: { label: 'Tugagan', bg: 'bg-gray-500/15', text: 'text-gray-400', dot: 'bg-gray-400' },
  // Race session
  WAITING: { label: 'Kutmoqda', bg: 'bg-yellow-500/15', text: 'text-yellow-400', dot: 'bg-yellow-400' },
  RUNNING: { label: 'Yugurmoqda', bg: 'bg-green-500/15', text: 'text-green-400', dot: 'bg-green-400 animate-pulse' },
  // Payment
  PAID: { label: "To'landi", bg: 'bg-green-500/15', text: 'text-green-400', dot: 'bg-green-400' },
  UNPAID: { label: "To'lanmagan", bg: 'bg-red-500/15', text: 'text-red-400', dot: 'bg-red-400' },
  FAILED: { label: 'Xato', bg: 'bg-red-500/15', text: 'text-red-400', dot: 'bg-red-400' },
  REFUNDED: { label: 'Qaytarildi', bg: 'bg-purple-500/15', text: 'text-purple-400', dot: 'bg-purple-400' },
  // Active / Inactive
  ACTIVE_USER: { label: 'Faol', bg: 'bg-green-500/15', text: 'text-green-400', dot: 'bg-green-400' },
  INACTIVE_USER: { label: 'Bloklangan', bg: 'bg-red-500/15', text: 'text-red-400', dot: 'bg-red-400' },
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || { label: status, bg: 'bg-gray-500/15', text: 'text-gray-400', dot: 'bg-gray-400' };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-heading font-semibold ${config.bg} ${config.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot} flex-shrink-0`} />
      {config.label}
    </span>
  );
}