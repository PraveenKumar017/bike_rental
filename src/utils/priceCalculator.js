export function calculateRental(bike, pickupDate, pickupTime, returnDate, returnTime) {
  const durationHours = Math.max(
    1,
    Math.ceil(
      (new Date(`${returnDate}T${returnTime || "10:00"}:00`).getTime() -
        new Date(`${pickupDate}T${pickupTime || "10:00"}:00`).getTime()) /
        (1000 * 60 * 60)
    )
  );

  const days = Math.ceil(durationHours / 24);
  let rentalCharge = 0;

  if (durationHours <= 24) {
    rentalCharge = (bike.hourlyPrice || 0) * durationHours;
  } else if (days >= 30) {
    rentalCharge = bike.monthlyPrice || 0;
  } else if (days >= 7) {
    rentalCharge = bike.weeklyPrice || 0;
  } else {
    rentalCharge = (bike.dailyPrice || 0) * days;
  }

  const securityDeposit = bike.securityDeposit || 0;
  const total = rentalCharge + securityDeposit;

  return {
    durationHours,
    rentalCharge,
    securityDeposit,
    total,
    breakdown: [
      {
        label: `Rental charge (${durationHours} hrs)`,
        amount: rentalCharge,
      },
      {
        label: "Security deposit (refundable)",
        amount: securityDeposit,
      },
    ],
    total,
  };
}

export function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}
