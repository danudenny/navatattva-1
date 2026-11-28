import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    let name = '';
    let email = '';
    let practice = 'General Inquiry';
    let message = '';
    let organization = '';

    const contentType = request.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      const body = await request.json();
      name = typeof body.name === 'string' ? body.name.trim() : '';
      email = typeof body.email === 'string' ? body.email.trim() : '';
      practice = typeof body.practice === 'string' ? body.practice.trim() : 'General Inquiry';
      message = typeof body.message === 'string' ? body.message.trim() : '';
      organization = typeof body.organization === 'string' ? body.organization.trim() : '';
    } else {
      const formData = await request.formData();
      name = (formData.get('name') as string)?.trim() || '';
      email = (formData.get('email') as string)?.trim() || '';
      practice = (formData.get('practice') as string)?.trim() || 'General Inquiry';
      message = (formData.get('message') as string)?.trim() || '';
      organization = (formData.get('organization') as string)?.trim() || '';
    }

    // Input Validation
    if (!name || name.length < 2) {
      return new Response(
        JSON.stringify({ success: false, error: 'Please provide a valid name.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ success: false, error: 'Please provide a valid email address.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!message || message.length < 10) {
      return new Response(
        JSON.stringify({ success: false, error: 'Please provide a brief description of your project (min 10 characters).' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const apiKey = import.meta.env.RESEND_API_KEY || process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.warn('[Resend Contact API] RESEND_API_KEY is not configured in environment.');
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Resend API key is not configured. Please set RESEND_API_KEY in your environment variables.'
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const resend = new Resend(apiKey);
    const toEmail = import.meta.env.CONTACT_TO_EMAIL || process.env.CONTACT_TO_EMAIL || 'navatattya@gmail.com';
    const fromEmail = import.meta.env.CONTACT_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL || 'Nava Tattva <onboarding@resend.dev>';

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Project Inquiry — Nava Tattva</title>
</head>
<body style="margin: 0; padding: 24px; background-color: #F3F1EA; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #111111;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #DCD8CB; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
    
    <!-- Header -->
    <div style="background-color: #111111; padding: 24px; color: #F3F1EA; border-bottom: 3px solid #FF5A1F;">
      <div style="font-size: 11px; font-family: monospace; letter-spacing: 0.2em; color: #FF5A1F; font-weight: bold; margin-bottom: 6px;">
        NAVA TATTVA / INITIATIVE INQUIRY
      </div>
      <h1 style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.02em;">
        New Project Brief from ${name}
      </h1>
    </div>

    <!-- Body Details -->
    <div style="padding: 28px; font-size: 14px; line-height: 1.6;">
      
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tr>
          <td style="padding: 8px 0; color: #707070; font-family: monospace; font-size: 12px; width: 140px;">NAME / CLIENT:</td>
          <td style="padding: 8px 0; font-weight: 600; color: #111111;">${name}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #707070; font-family: monospace; font-size: 12px;">WORK EMAIL:</td>
          <td style="padding: 8px 0; font-weight: 600;"><a href="mailto:${email}" style="color: #FF5A1F; text-decoration: none;">${email}</a></td>
        </tr>
        ${
          organization
            ? `<tr>
          <td style="padding: 8px 0; color: #707070; font-family: monospace; font-size: 12px;">ORGANIZATION:</td>
          <td style="padding: 8px 0; font-weight: 600; color: #111111;">${organization}</td>
        </tr>`
            : ''
        }
        <tr>
          <td style="padding: 8px 0; color: #707070; font-family: monospace; font-size: 12px;">PRACTICE AREA:</td>
          <td style="padding: 8px 0; font-weight: 600; color: #111111;"><span style="display: inline-block; padding: 2px 8px; background-color: #F3F1EA; border-radius: 4px; font-family: monospace; font-size: 12px;">${practice}</span></td>
        </tr>
      </table>

      <div style="border-top: 1px solid #E6E3D8; padding-top: 18px; margin-top: 12px;">
        <div style="font-size: 11px; font-family: monospace; letter-spacing: 0.15em; color: #707070; text-transform: uppercase; margin-bottom: 8px;">
          PROJECT SCOPE &amp; GOALS:
        </div>
        <div style="background-color: #F9F8F5; border: 1px solid #E6E3D8; border-radius: 8px; padding: 16px; font-size: 14px; color: #323232; white-space: pre-wrap; line-height: 1.7;">${message}</div>
      </div>

      <div style="margin-top: 28px; padding-top: 18px; border-top: 1px solid #E6E3D8; text-align: center;">
        <a href="mailto:${email}?subject=${encodeURIComponent(`Re: Your inquiry to Nava Tattva [${practice}]`)}" style="display: inline-block; background-color: #FF5A1F; color: #ffffff; padding: 12px 24px; border-radius: 6px; font-weight: 700; font-size: 13px; text-decoration: none; font-family: monospace; letter-spacing: 0.05em;">
          Reply Directly to ${name} →
        </a>
      </div>

    </div>

    <!-- Footer -->
    <div style="background-color: #FAF9F5; padding: 16px 28px; border-top: 1px solid #DCD8CB; font-size: 11px; color: #8C8C8C; font-family: monospace; display: flex; justify-content: space-between;">
      <span>PT Nava Tattva Teknologi</span>
      <span>Technology, built from first principles.</span>
    </div>

  </div>
</body>
</html>
    `;

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New Project Inquiry from ${name} [${practice}]`,
      html: htmlContent
    });

    if (error) {
      console.error('[Resend Error]', error);
      return new Response(
        JSON.stringify({ success: false, error: error.message || 'Failed to send email via Resend.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Your initiative brief has been received. Our engineering team will respond within 24 hours.',
        id: data?.id
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err: unknown) {
    console.error('[Contact API Unexpected Error]', err);
    const errorMessage = err instanceof Error ? err.message : 'Internal Server Error';
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
