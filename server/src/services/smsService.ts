/**
 * Sends an SMS via Twilio REST API when Twilio environment variables are configured.
 * Never throws so complaint submission succeeds even if SMS delivery fails.
 */
export async function sendComplaintSms(phone: string, referenceId: string): Promise<void> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const apiKeySid = process.env.TWILIO_API_KEY_SID?.trim();
  const apiKeySecret = process.env.TWILIO_API_KEY_SECRET?.trim();
  const fromNumber = process.env.TWILIO_FROM_NUMBER?.trim();

  if (!accountSid || !apiKeySid || !apiKeySecret || !fromNumber) return;

  const cleaned = phone.trim().replace(/\s+/g, '');
  if (!cleaned) return;

  // Normalize local Algerian numbers (05/06/07xxxxxxxx -> +213...)
  const toNumber = cleaned.startsWith('+')
    ? cleaned
    : cleaned.startsWith('0')
      ? `+213${cleaned.slice(1)}`
      : `+213${cleaned}`;

  const body = new URLSearchParams({
    To: toNumber,
    From: fromNumber,
    Body: `منصة سجلك: تم استلام شكواك بنجاح. رمز المتابعة الخاص بك هو: ${referenceId}`,
  });

  const auth = Buffer.from(`${apiKeySid}:${apiKeySecret}`).toString('base64');

  try {
    await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    });
  } catch {
    // Ignore transient SMS errors
  }
}
