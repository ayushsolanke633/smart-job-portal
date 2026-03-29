// Welcome email template
const welcomeEmail = (name) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    .header { background: #4F46E5; padding: 30px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 28px; }
    .body { padding: 30px; }
    .body h2 { color: #333; }
    .body p { color: #666; line-height: 1.6; }
    .btn { display: inline-block; background: #4F46E5; color: white; padding: 12px 30px; border-radius: 8px; text-decoration: none; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9f9f9; padding: 20px; text-align: center; color: #999; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>💼 JobPortal</h1>
    </div>
    <div class="body">
      <h2>Welcome, ${name}! 🎉</h2>
      <p>Thank you for joining <strong>JobPortal</strong> — your gateway to amazing career opportunities!</p>
      <p>Here's what you can do:</p>
      <ul>
        <li>🔍 Browse thousands of job listings</li>
        <li>📄 Upload your resume</li>
        <li>⚡ Get smart job recommendations</li>
        <li>📊 Track your applications</li>
      </ul>
      <a href="${process.env.FRONTEND_URL}/jobs" class="btn">Browse Jobs Now</a>
    </div>
    <div class="footer">
      <p>© 2026 JobPortal. All rights reserved.</p>
      <p>You received this email because you registered on JobPortal.</p>
    </div>
  </div>
</body>
</html>
`;

// Application confirmation email
const applicationConfirmEmail = (name, jobTitle, company) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    .header { background: #4F46E5; padding: 30px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 28px; }
    .body { padding: 30px; }
    .body h2 { color: #333; }
    .body p { color: #666; line-height: 1.6; }
    .job-card { background: #f0f0ff; border-left: 4px solid #4F46E5; padding: 15px 20px; border-radius: 8px; margin: 20px 0; }
    .job-card h3 { color: #4F46E5; margin: 0 0 5px 0; }
    .job-card p { margin: 0; color: #666; }
    .btn { display: inline-block; background: #4F46E5; color: white; padding: 12px 30px; border-radius: 8px; text-decoration: none; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9f9f9; padding: 20px; text-align: center; color: #999; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>💼 JobPortal</h1>
    </div>
    <div class="body">
      <h2>Application Submitted! ✅</h2>
      <p>Hi <strong>${name}</strong>,</p>
      <p>Your application has been successfully submitted. Here are the details:</p>
      <div class="job-card">
        <h3>${jobTitle}</h3>
        <p>🏢 ${company}</p>
      </div>
      <p>The recruiter will review your application and get back to you soon.</p>
      <p>You can track your application status in your dashboard.</p>
      <a href="${process.env.FRONTEND_URL}/dashboard" class="btn">View Dashboard</a>
    </div>
    <div class="footer">
      <p>© 2026 JobPortal. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
`;

// Application status update email
const statusUpdateEmail = (name, jobTitle, company, status, recruiterNote) => {
  const statusConfig = {
    accepted: { color: "#10B981", emoji: "🎉", message: "Congratulations! Your application has been accepted!" },
    rejected: { color: "#EF4444", emoji: "😔", message: "Unfortunately, your application was not selected this time." },
    reviewed: { color: "#3B82F6", emoji: "👀", message: "Great news! The recruiter has reviewed your application." },
  };

  const config = statusConfig[status] || statusConfig.reviewed;

  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    .header { background: #4F46E5; padding: 30px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 28px; }
    .body { padding: 30px; }
    .status-badge { display: inline-block; background: ${config.color}; color: white; padding: 8px 20px; border-radius: 20px; font-weight: bold; text-transform: uppercase; font-size: 14px; }
    .job-card { background: #f0f0ff; border-left: 4px solid #4F46E5; padding: 15px 20px; border-radius: 8px; margin: 20px 0; }
    .job-card h3 { color: #4F46E5; margin: 0 0 5px 0; }
    .note-box { background: #fffbeb; border: 1px solid #fcd34d; padding: 15px; border-radius: 8px; margin: 15px 0; }
    .btn { display: inline-block; background: #4F46E5; color: white; padding: 12px 30px; border-radius: 8px; text-decoration: none; margin: 20px 0; font-weight: bold; }
    .footer { background: #f9f9f9; padding: 20px; text-align: center; color: #999; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>💼 JobPortal</h1>
    </div>
    <div class="body">
      <h2>${config.emoji} Application Update</h2>
      <p>Hi <strong>${name}</strong>,</p>
      <p>${config.message}</p>
      <p>Status: <span class="status-badge">${status}</span></p>
      <div class="job-card">
        <h3>${jobTitle}</h3>
        <p>🏢 ${company}</p>
      </div>
      ${recruiterNote ? `
      <div class="note-box">
        <strong>📝 Recruiter's Note:</strong>
        <p style="margin: 8px 0 0 0;">${recruiterNote}</p>
      </div>` : ""}
      <a href="${process.env.FRONTEND_URL}/dashboard" class="btn">View Dashboard</a>
    </div>
    <div class="footer">
      <p>© 2026 JobPortal. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
  `;
};

module.exports = { welcomeEmail, applicationConfirmEmail, statusUpdateEmail };