

// import Student from "../models/user/AuthModel.js";
// import VerificationModel from "../models/user/VerificationModel.js";
// import { generateAccessToken, generateRefreshToken } from "../utilities/jwt.js";
// import { generateOTP, hashOTP } from "../utilities/otpUtils.js";
// import { sendToEmail } from "../utilities/sendEmail.js";
// import { sendToSMS } from "../utilities/sendSMS.js";
// import bcrypt from "bcryptjs";

// /* -------------------------- SEND OTP -------------------------- */
// export const sendOTP = async (req, res) => {
//   try {
//     const { emailOrPhone, purpose } = req.body; // purpose = "register" or "login"

//     if (!emailOrPhone || !purpose)
//       return res.status(400).json({ msg: "Email/Phone and purpose required" });

//     const otp = generateOTP();
//     const hashedOTP = await hashOTP(otp);

//     await VerificationModel.findOneAndUpdate(
//       { emailOrPhone, purpose },
//       { otp: hashedOTP, verified: false, createdAt: new Date() },
//       { upsert: true, new: true }
//     );

//     if (emailOrPhone.includes("@")) {
//       await sendToEmail({
//         to: emailOrPhone,
//         subject: "Your OTP Code",
//         html: `<p>Your OTP is <b>${otp}</b>. It expires in 5 minutes.</p>`,
//       });
//     } else {
//       await sendToSMS(emailOrPhone, `Your OTP is ${otp}. It expires in 5 minutes.`);
//     }

//     res.status(200).json({ msg: "OTP sent successfully" });
//   } catch (error) {
//     console.error("Send OTP Error:", error);
//     res.status(500).json({ msg: "Failed to send OTP", error: error.message });
//   }
// };

// /* -------------------------- VERIFY OTP (REGISTER or LOGIN) -------------------------- */
// export const verifyOTP = async (req, res) => {
//   try {
//     const { emailOrPhone, otp, name, studying, city } = req.body;

//     if (!emailOrPhone || !otp)
//       return res.status(400).json({ msg: "Email/Phone and OTP required" });

//     const record = await VerificationModel.findOne({
//       emailOrPhone,
//       verified: false,
//     });

//     if (!record) return res.status(400).json({ msg: "No OTP found. Please resend OTP." });

//     const isValid = await bcrypt.compare(otp, record.otp);
//     if (!isValid) return res.status(400).json({ msg: "Invalid OTP" });

//     record.verified = true;
//     await record.save();

//     // ✅ If user already exists → LOGIN
//     let student = await Student.findOne({
//       $or: [{ email: emailOrPhone }, { mobileNumber: emailOrPhone }],
//     });

//     if (!student) {
//       // ✅ REGISTER (only if new)
//       student = await Student.create({
//         name: name || "New User",
//         email: emailOrPhone.includes("@") ? emailOrPhone : undefined,
//         mobileNumber: !emailOrPhone.includes("@") ? emailOrPhone : undefined,
//         studying,
//         city,
//       });
//     }

//     const accessToken = generateAccessToken(student._id);
//     const refreshToken = generateRefreshToken(student._id);

//     res.cookie("refreshToken", refreshToken, {
//       httpOnly: true,
//       secure: true,
//       sameSite: "Strict",
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//     });

//     res.status(200).json({
//       msg: student ? "Login successful" : "Registered successfully",
//       accessToken,
//       student: {
//         id: student._id,
//         name: student.name,
//         email: student.email,
//         mobileNumber: student.mobileNumber,
//         studying: student.studying,
//         city: student.city,
//       },
//     });
//   } catch (error) {
//     console.error("Verify OTP Error:", error);
//     res.status(500).json({ msg: "OTP verification failed", error: error.message });
//   }
// };

// /* -------------------------- LOGOUT -------------------------- */
// export const logout = async (req, res) => {
//   res.clearCookie("refreshToken");
//   res.status(200).json({ msg: "Logged out successfully" });
// };


import Student from "../models/user/AuthModel.js";
import VerificationModel from "../models/user/VerificationModel.js";
import { generateAccessToken, generateRefreshToken } from "../utilities/jwt.js";
import { generateOTP, hashOTP } from "../utilities/otpUtils.js";
import { sendToEmail } from "../utilities/sendEmail.js";
import { sendToSMS } from "../utilities/sendSMS.js";
import bcrypt from "bcryptjs";

/* -------------------------- SEND OTP -------------------------- */
export const sendOTP = async (req, res) => {
  try {
    const { emailOrPhone, purpose } = req.body; // purpose = "register" or "login"

    if (!emailOrPhone || !purpose)
      return res.status(400).json({ msg: "Email/Phone and purpose required" });

    const otp = generateOTP();
    const hashedOTP = await hashOTP(otp);

    await VerificationModel.findOneAndUpdate(
      { emailOrPhone, purpose },
      { otp: hashedOTP, verified: false, createdAt: new Date() },
      { upsert: true, new: true }
    );

    if (emailOrPhone.includes("@")) {
      await sendToEmail({
        to: emailOrPhone,
        subject: "Your OTP Code",
        html: `<p>Your OTP is <b>${otp}</b>. It expires in 5 minutes.</p>`,
      });
    } else {
      await sendToSMS(emailOrPhone, `Your OTP is ${otp}. It expires in 5 minutes.`);
    }

    res.status(200).json({ msg: "OTP sent successfully" });
  } catch (error) {
    console.error("Send OTP Error:", error);
    res.status(500).json({ msg: "Failed to send OTP", error: error.message });
  }
};

/* -------------------------- VERIFY OTP (REGISTER or LOGIN) -------------------------- */
export const verifyOTP = async (req, res) => {
  try {
    const {
      emailOrPhone,
      otp,
      name,
      city,
      state,
      course,
      gender,
      addresses,
    } = req.body;

    if (!emailOrPhone || !otp)
      return res.status(400).json({ msg: "Email/Phone and OTP required" });

    const record = await VerificationModel.findOne({
      emailOrPhone,
      verified: false,
    });

    if (!record) return res.status(400).json({ msg: "No OTP found. Please resend OTP." });

    const isValid = await bcrypt.compare(otp, record.otp);
    if (!isValid) return res.status(400).json({ msg: "Invalid OTP" });

    record.verified = true;
    await record.save();

    // ✅ If student already exists → LOGIN
    let student = await Student.findOne({
      $or: [{ email: emailOrPhone }, { mobileNumber: emailOrPhone }],
    });

    if (!student) {
      // ✅ REGISTER (new student)
      student = await Student.create({
        name: name || "New User",
        email: emailOrPhone.includes("@") ? emailOrPhone : undefined,
        mobileNumber: !emailOrPhone.includes("@") ? emailOrPhone : undefined,
        city,
        state,
        course,
        gender,
        addresses: addresses || [],
      });
    }

    const accessToken = generateAccessToken(student._id);
    const refreshToken = generateRefreshToken(student._id);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      msg: student ? "Login successful" : "Registered successfully",
      accessToken,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        mobileNumber: student.mobileNumber,
        city: student.city,
        state: student.state,
        course: student.course,
        gender: student.gender,
        role: student.role,
      },
    });
  } catch (error) {
    console.error("Verify OTP Error:", error);
    res.status(500).json({ msg: "OTP verification failed", error: error.message });
  }
};

/* -------------------------- LOGOUT -------------------------- */
export const logout = async (req, res) => {
  res.clearCookie("refreshToken");
  res.status(200).json({ msg: "Logged out successfully" });
};
