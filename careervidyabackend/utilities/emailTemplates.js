export const otpTemplate = (otp, context = "Password Reset") => ({
  subject: `CareerVidya OTP Code (valid 10 minutes)`,
  html: `
    <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px; background: #fafafa;">
      <h2 style="color: #2c3e50;">${context}</h2>
      <p style="font-size: 15px; color: #555;">
        Use the OTP code below to proceed.
      </p>
      <div style="text-align: center; margin: 30px 0;">
        <span style="display: inline-block; background: #2ecc71; color: #fff; padding: 15px 25px; font-size: 20px; font-weight: bold; border-radius: 8px; letter-spacing: 2px;">
          ${otp}
        </span>
      </div>
      <p style="font-size: 14px; color: #888;">
        ⚠️ Valid for <strong>10 minutes</strong>. Do not share it with anyone.
      </p>
      <p style="font-size: 14px; color: #888;">
        If you didn’t request this, you can ignore this email.
      </p>
      <hr/>
      <p style="font-size: 12px; color: #aaa; text-align: center;">
        &copy; ${new Date().getFullYear()} BobbyMart. All rights reserved.
      </p>
    </div>
  `
});

export const welcomeTemplate = (name) => ({
  subject: `👋 Welcome to careerVidya, ${name}!`,
  html: `
    <h2>Welcome, ${name}!</h2>
    <p>We’re excited to have you onboard. Start exploring careervidya today 🚀</p>
  `
});

export const newsletterTemplate = (subject, body) => ({
  subject,
  html: `
    <h2>${subject}</h2>
    <div>${body}</div>
  `
});
