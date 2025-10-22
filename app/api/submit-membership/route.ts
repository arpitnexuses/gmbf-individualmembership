import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';

// Validation schema for form data
const membershipSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  reenterEmail: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  address: z.string().min(1, 'Address is required'),
  companyName: z.string().min(1, 'Company name is required'),
  primaryIndustry: z.string().min(1, 'Primary industry is required'),
  primaryIndustryOther: z.string().optional(),
});

// Email template
const createEmailTemplate = (data: any) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Membership Application</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f8f9fa;
          margin: 0;
          padding: 20px;
        }
        .container {
          max-width: 800px;
          margin: 0 auto;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #5fce7d 0%, #4fb86a 100%);
          color: white;
          padding: 30px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: 600;
        }
        .header p {
          margin: 10px 0 0 0;
          opacity: 0.9;
          font-size: 16px;
        }
        .content {
          padding: 40px;
        }
        .form-section {
          margin-bottom: 30px;
        }
        .form-section h2 {
          color: #2c3e50;
          font-size: 20px;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 2px solid #5fce7d;
        }
        .field-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        .field {
          margin-bottom: 15px;
        }
        .field-label {
          font-weight: 600;
          color: #555;
          margin-bottom: 5px;
          display: block;
        }
        .field-value {
          background: #f8f9fa;
          padding: 12px 15px;
          border-radius: 8px;
          border-left: 4px solid #5fce7d;
          font-size: 16px;
        }
        .full-width {
          grid-column: 1 / -1;
        }
        .footer {
          background: #f8f9fa;
          padding: 20px;
          text-align: center;
          color: #666;
          font-size: 14px;
        }
        .timestamp {
          background: #e9ecef;
          padding: 15px;
          border-radius: 8px;
          margin-top: 20px;
          text-align: center;
          font-style: italic;
        }
        @media (max-width: 600px) {
          .field-group {
            grid-template-columns: 1fr;
          }
          .content {
            padding: 20px;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 New Membership Application</h1>
          <p>GMBF Global Membership Form Submission</p>
        </div>
        
        <div class="content">
          <div class="form-section">
            <h2>👤 Personal Information</h2>
            <div class="field-group">
              <div class="field">
                <span class="field-label">First Name</span>
                <div class="field-value">${data.firstName}</div>
              </div>
              <div class="field">
                <span class="field-label">Last Name</span>
                <div class="field-value">${data.lastName}</div>
              </div>
            </div>
            <div class="field-group">
              <div class="field">
                <span class="field-label">Email Address</span>
                <div class="field-value">${data.email}</div>
              </div>
              <div class="field">
                <span class="field-label">Phone Number</span>
                <div class="field-value">${data.phone}</div>
              </div>
            </div>
            <div class="field">
              <span class="field-label">Address</span>
              <div class="field-value">${data.address}</div>
            </div>
          </div>

          <div class="form-section">
            <h2>🏢 Business Information</h2>
            <div class="field-group">
              <div class="field">
                <span class="field-label">Company Name</span>
                <div class="field-value">${data.companyName}</div>
              </div>
              <div class="field">
                <span class="field-label">Primary Industry</span>
                <div class="field-value">${data.primaryIndustry}</div>
              </div>
            </div>
            ${data.primaryIndustryOther ? `
              <div class="field">
                <span class="field-label">Additional Industry Details</span>
                <div class="field-value">${data.primaryIndustryOther}</div>
              </div>
            ` : ''}
          </div>

          <div class="timestamp">
            📅 Application submitted on ${new Date().toLocaleString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              timeZoneName: 'short'
            })}
          </div>
        </div>

        <div class="footer">
          <p>This is an automated message from the GMBF Global membership application system.</p>
          <p>Please review the application and respond accordingly.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // Debug: Log all form data keys
    console.log('Form data keys:', Array.from(formData.keys()));
    
    // Extract form data
    const data = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      reenterEmail: formData.get('reenterEmail') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      companyName: formData.get('companyName') as string,
      primaryIndustry: formData.get('primaryIndustry') as string,
      primaryIndustryOther: formData.get('primaryIndustryOther') as string,
    };

    // Debug: Log extracted data
    console.log('Extracted data:', data);

    // Validate form data
    const validationResult = membershipSchema.safeParse(data);
    if (!validationResult.success) {
      console.log('Validation errors:', validationResult.error.errors);
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    // Check if emails match
    if (data.email !== data.reenterEmail) {
      return NextResponse.json(
        { error: 'Email addresses do not match' },
        { status: 400 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Get recipients
    const recipients = process.env.MEMBERSHIP_EMAIL?.split(',').map(email => email.trim()) || [];
    const additionalRecipients = process.env.ADDITIONAL_RECIPIENTS?.split(',').map(email => email.trim()).filter(Boolean) || [];
    const allRecipients = [...recipients, ...additionalRecipients];

    if (allRecipients.length === 0) {
      return NextResponse.json(
        { error: 'No email recipients configured' },
        { status: 500 }
      );
    }

    // Prepare email attachments (if any files were uploaded)
    const attachments: any[] = [];
    
    // Check for uploaded files
    const files = formData.getAll('files') as File[];
    for (const file of files) {
      if (file && file.size > 0) {
        const buffer = Buffer.from(await file.arrayBuffer());
        attachments.push({
          filename: file.name,
          content: buffer,
          contentType: file.type,
        });
      }
    }

    // Create thank you email template for the user
    const createThankYouTemplate = (data: any) => {
      return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Thank You - GMBF Global</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              line-height: 1.6;
              color: #333;
              background-color: #f8f9fa;
              margin: 0;
              padding: 20px;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background: white;
              border-radius: 12px;
              box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
              overflow: hidden;
            }
            .header {
              background: linear-gradient(135deg, #5fce7d 0%, #4fb86a 100%);
              color: white;
              padding: 40px 30px;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 32px;
              font-weight: 600;
            }
            .header p {
              margin: 10px 0 0 0;
              opacity: 0.9;
              font-size: 18px;
            }
            .content {
              padding: 40px;
            }
            .message {
              font-size: 18px;
              line-height: 1.8;
              margin-bottom: 30px;
              color: #555;
            }
            .highlight {
              background: #f0f9ff;
              border-left: 4px solid #5fce7d;
              padding: 20px;
              margin: 20px 0;
              border-radius: 8px;
            }
            .footer {
              background: #f8f9fa;
              padding: 30px;
              text-align: center;
              color: #666;
              font-size: 14px;
            }
            .contact-info {
              background: #fff;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 20px;
              margin: 20px 0;
            }
            .contact-info h3 {
              color: #5fce7d;
              margin-top: 0;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 Thank You!</h1>
              <p>GMBF Global Membership Application</p>
            </div>
            
            <div class="content">
              <div class="message">
                Dear <strong>${data.firstName} ${data.lastName}</strong>,
              </div>
              
              <div class="message">
                Thank you for submitting your membership application to GMBF Global. We have successfully received your application and are excited about the possibility of welcoming you to our community.
              </div>

              <div class="highlight">
                <strong>What happens next?</strong><br>
                Our team will review your application and contact you within 2-3 business days to discuss the next steps in the membership process.
              </div>

              <div class="contact-info">
                <h3>📋 Application Summary</h3>
                <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
                <p><strong>Company:</strong> ${data.companyName}</p>
                <p><strong>Industry:</strong> ${data.primaryIndustry}</p>
                <p><strong>Email:</strong> ${data.email}</p>
                <p><strong>Phone:</strong> ${data.phone}</p>
                <p><strong>Application Date:</strong> ${new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</p>
              </div>

              <div class="message">
                If you have any questions or need to update your application, please don't hesitate to contact us.
              </div>
            </div>

            <div class="footer">
              <p><strong>GMBF Global</strong></p>
              <p>For any enquiries, please write to <a href="mailto:membership@gmbfglobal.com" style="color: #5fce7d;">membership@gmbfglobal.com</a></p>
              <p>This is an automated confirmation email. Please do not reply to this message.</p>
            </div>
          </div>
        </body>
        </html>
      `;
    };

    // Send email to team
    const teamMailOptions = {
      from: process.env.SMTP_FROM,
      to: allRecipients.join(', '),
      subject: `🎉 New Membership Application - ${data.firstName} ${data.lastName} (${data.companyName})`,
      html: createEmailTemplate(data),
      attachments: attachments.length > 0 ? attachments : undefined,
    };

    // Send thank you email to user
    const userMailOptions = {
      from: process.env.SMTP_FROM,
      to: data.email,
      subject: `🎉 Thank You - GMBF Global Membership Application Received`,
      html: createThankYouTemplate(data),
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(teamMailOptions),
      transporter.sendMail(userMailOptions)
    ]);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Membership application submitted successfully!',
        recipients: allRecipients 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error submitting membership application:', error);
    return NextResponse.json(
      { error: 'Failed to submit application. Please try again.' },
      { status: 500 }
    );
  }
}
