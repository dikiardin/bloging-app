import * as Yup from "yup";

export const SignInSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6")
    .required("Password is required"),
});

export interface ISignInValue {
  email: string;
  password: string;
}
