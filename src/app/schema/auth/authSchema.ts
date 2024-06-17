import * as Yup from "yup";

export const SignupSchema = Yup.object({
  username: Yup.string()
    .min(5, "Min 5 characters")
    .max(10, "Max 10 characters")
    .required("Required"),
  email: Yup.string().email("Invalid email address").required("Required"),
  passwd: Yup.string()
    .matches(/[0-9]/, "Atleast 1 number")
    .matches(/[a-z]/, "Atleast 1 lowercase letter")
    .matches(/[A-Z]/, "Atleast 1 uppercase letter")
    .matches(/[^\w]/, "Atleast 1 special character")
    .min(8, "Min 8 characters")
    .required("Required"),
  confirmpass: Yup.string()
    .oneOf([Yup.ref("passwd")], "Passwords do not match")
    .required("Required"),
});

export const LoginSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Required"),
  passwd: Yup.string().required("Required"),
});

export const signupInitialValues = {
  username: "",
  email: "",
  passwd: "",
  confirmpass: "",
};

export const loginInitialValues = { email: "", passwd: "" };
