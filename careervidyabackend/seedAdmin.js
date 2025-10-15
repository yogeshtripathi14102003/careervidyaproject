import userModel from "./models/user/AuthModel.js";
// import studentSchema from "./models/studentModel.js";
 import bcrypt from "bcryptjs";

import {ROLE_TEMPLATES} from "./constant/roleTemplates.js"
import {PERMISSIONS} from "./constant/permission.js";
;export const seedDefaultAdmin = async () => {
  const adminEmail = "yk3543671@gmail.com";
  const adminPassword = "yogesh@2003"; // Store in env for production

  const exists = await userModel.findOne({ email: adminEmail, role: "admin" });
  if (exists) return;

  await userModel.create({
    email: adminEmail,
    password: adminPassword,
    name: "Default Admin",
    phone: "0000000000",
    countryCode: "+00",
    role: "admin",
    permissions: ROLE_TEMPLATES.admin,
  });

  console.log(`✅ Default admin seeded: ${adminEmail}`);
};
