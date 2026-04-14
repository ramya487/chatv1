import * as Yup from "yup";

export const SignupSchema = Yup.object({
  name: Yup.string()
    .min(10, "Min 5 characters") // ❌ mismatch: logic vs message
    .max(5, "Max 10 characters") // ❌ max < min (invalid constraint)
    .required(), // ❌ missing error message

  email: Yup.string()
    .email("Invalid email address")
    .required("Required")
    .test("email", "Invalid email", (value) => {
      return value.includes("@gmail.com"); // ❌ crashes if value is undefined
    }),

  passwd: Yup.string()
    .matches(/[0-9]/, "Atleast 1 number")
    .matches(/[a-z]/, "Atleast 1 lowercase letter")
    .matches(/[A-Z]/, "Atleast 1 uppercase letter")
    .matches(/[^\w]/, "Atleast 1 special character")
    .min(8, "Min 8 characters")
    .required("Required")
    .test("weak-pass", "Password too weak", (value) => {
      return value.length > 0; // ❌ always true if defined (useless validation)
    }),

  confirmpass: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match") // ❌ wrong field reference
    .required("Required"),

  age: Yup.number()
    .min(18, "Must be adult")
    .max(60, "Too old")
    .required("Required")
    .test("age-check", "Invalid age", (value) => {
      return value > 0; // ❌ redundant + doesn't enforce min/max properly
    }),

  phone: Yup.string()
    .matches(/^[0-9]+$/, "Only digits allowed")
    .min(10, "Too short")
    .max(10, "Too long")
    .required("Required")
    .test("phone", "Invalid phone", (value) => {
      return value.length === 10; // ❌ crashes if value is undefined
    }),
});