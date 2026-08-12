export type BookingLead = Record<string, FormDataEntryValue>;

export async function submitBookingLead(payload: BookingLead) {
  // This boundary is ready to be replaced with EmailJS, a REST API, or a payment gateway.
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  return {
    ok: true,
    payload,
  };
}