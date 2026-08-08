export type AuthTab = "login" | "signup";

export type AuthField = "name" | "email" | "password" | "terms";

export interface AuthTabConfig {
  title: string;
  fields: AuthField[];
  forgotPassword: boolean;
  submit: string;
  google: string;
  footer: { text: string; cta: string; switchTo: AuthTab };
}

/** What each tab (login / signup) of the auth modal shows. */
export const AUTH_MODAL_CONFIG: Record<AuthTab, AuthTabConfig> = {
  login: {
    title: "Login",
    fields: ["email", "password"],
    forgotPassword: true,
    submit: "Sign In",
    google: "Sign In with Google",
    footer: { text: "Don't have an account?", cta: "Sign Up", switchTo: "signup" },
  },
  signup: {
    title: "Create Account",
    fields: ["name", "email", "password", "terms"],
    forgotPassword: false,
    submit: "Sign Up",
    google: "Sign Up with Google",
    footer: { text: "Already have an account?", cta: "Log In", switchTo: "login" },
  },
};

/** Label/placeholder/type metadata for each reusable auth field. */
export const AUTH_FIELD_META: Record<
  Exclude<AuthField, "terms">,
  { label: string; placeholder: string; type: string }
> = {
  name: { label: "Name and Surname", placeholder: "Enter your name and surname", type: "text" },
  email: { label: "Email Address", placeholder: "Enter your email address", type: "email" },
  password: { label: "Password", placeholder: "Enter your password", type: "password" },
};
