const calculateCancellationRefund = (paidAmount) => {
  const refundPercentage = 0.5;
  return Math.round(paidAmount * refundPercentage);
};

module.exports = { calculateCancellationRefund };
