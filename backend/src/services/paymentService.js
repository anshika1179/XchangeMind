const calculateCommission = (amount, isNewTeacherBoost = false, commissionRate = 0.1) => {
  if (isNewTeacherBoost) {
    return { platformCommission: 0, teacherEarning: amount };
  }
  const platformCommission = Math.round(amount * commissionRate);
  const teacherEarning = amount - platformCommission;
  return { platformCommission, teacherEarning };
};

module.exports = { calculateCommission };
