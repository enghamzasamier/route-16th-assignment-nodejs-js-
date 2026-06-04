import z from "zod";
import { generalFields } from "../../../core";

export const signupSchema = z.object({
  userName: generalFields.userName,
  email: generalFields.email,
  password: generalFields.password,
  phoneNumber: generalFields.phoneNumber,
  gender: generalFields.gender,
});

export const loginSchema = z.object({
  email: generalFields.email,
  password: z.string(),
});

export const forgetPasswordSchema = z.object({
  email: generalFields.email,
});

export const verifyAccountSchema = z.object({
  email: generalFields.email,
  otp: z.string().length(6, "otp must be 6 numbers"),
});

export const sendOTPSchema = z.object({
  email: generalFields.email,
});

export const resetPasswordSchema = z.object({
  email: generalFields.email,
  otp: z.string().length(6, "otp must be 6 numbers"),
  newPassword: generalFields.password,
});
