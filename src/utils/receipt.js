function buildPdfLines(booking, bike) {
  const lines = [
    "THROTTLE BIKE RENTAL - DEMO RECEIPT",
    "----------------------------------",
    `Booking Reference: ${booking.reference}`,
    `Status: ${booking.status || "Demo Booking Confirmed"}`,
    "",
    "CUSTOMER",
    `Name: ${booking.customer ? booking.customer.name : "N/A"}`,
    `Email: ${booking.customer ? booking.customer.email : "N/A"}`,
    `Phone: ${booking.customer ? booking.customer.phone : "N/A"}`,
    "",
    "VEHICLE",
    `${bike ? bike.brand + " " + bike.model : "N/A"}`,
    `Category: ${bike ? bike.category : "N/A"} Fuel: ${bike ? bike.fuelType : "N/A"}`,
    "",
    "TRIP",
    `Pickup: ${booking.pickupLocation} on ${booking.pickupDate} at ${booking.pickupTime}`,
    `Return: ${booking.returnDate} at ${booking.returnTime}`,
    `Duration: ${booking.durationHours} hours`,
    "",
    "PAYMENT",
    `Rental charge: INR ${Number(booking.rentalCharge || 0)}`,
    `Security deposit: INR ${Number(booking.securityDeposit || 0)}`,
    `Estimated total: INR ${Number(booking.total || 0)}`,
    "",
    "This is a DEMO booking. Not a real reservation.",
  ];
  return lines;
}

export function downloadReceipt(booking, bike) {
  const lines = buildPdfLines(booking, bike);
  const contentParts = [];
  lines.forEach((line, i) => {
    const y = 745 - i * 20;
    const size = line.startsWith("THROTTLE") ? 18 : 11;
    let text = line.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
    contentParts.push(`BT /F1 ${size} Tf 50 ${y} Td (${text}) Tj ET`);
  });
  const stream = contentParts.join("\n");

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((body, i) => {
    offsets[i + 1] = pdf.length;
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `throttle-receipt-${booking.reference || "demo"}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
