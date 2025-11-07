import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, institution, interest, message } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !institution) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Email to you (info@radailabs.in)
    const emailToYou = await resend.emails.send({
      from: 'RadAI Demo Request <onboarding@resend.dev>', // You'll need to verify your domain with Resend
      to: 'info@radailabs.in',
      subject: `New Demo Request from ${firstName} ${lastName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #0066cc; padding-bottom: 10px;">New Demo Request</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin-top: 20px;">
            <p><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Institution:</strong> ${institution}</p>
            <p><strong>Primary Interest:</strong> ${interest || 'Not specified'}</p>
            ${message ? `<p><strong>Message:</strong></p><p style="background-color: white; padding: 15px; border-radius: 5px; margin-top: 10px;">${message}</p>` : ''}
          </div>
          <p style="margin-top: 20px; color: #666; font-size: 12px;">This email was sent from the RadAI website demo request form.</p>
        </div>
      `,
    });

    // Confirmation email to user
    const emailToUser = await resend.emails.send({
      from: 'RadAI <onboarding@resend.dev>', // You'll need to verify your domain with Resend
      to: email,
      subject: 'Thank you for your demo request - RadAI',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0066cc;">Thank you for your interest in RadAI!</h2>
          <p>Dear ${firstName},</p>
          <p>Thank you for requesting a demo of RadAI's medical imaging solutions. We have received your request and our team will get back to you within 24 hours.</p>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Your Request Details:</strong></p>
            <p>Institution: ${institution}</p>
            <p>Primary Interest: ${interest || 'Not specified'}</p>
          </div>
          <p>In the meantime, feel free to explore our solutions:</p>
          <ul>
            <li><strong>MammoQ</strong> - AI-powered breast cancer screening</li>
            <li><strong>MedAxis</strong> - Automated MSK alignment analysis</li>
            <li><strong>AtrofiQ</strong> - AI-powered brain volumetrics</li>
          </ul>
          <p>If you have any urgent questions, please contact us at <a href="mailto:info@radailabs.in">info@radailabs.in</a></p>
          <p>Best regards,<br><strong>The RadAI Team</strong></p>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          <p style="color: #666; font-size: 12px;">RadAI - Precision at Scale. Intelligence in Every Image.</p>
        </div>
      `,
    });

    return NextResponse.json({ 
      success: true,
      message: 'Demo request submitted successfully' 
    });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    );
  }
}

