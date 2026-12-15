
export type LoginCredentials = {
  email: string;
  password: string;
};

export function validateLoginForm(
  formData: FormData
): LoginCredentials | null {
  const emails = formData.getAll("email");
  const passwords = formData.getAll("password");

  if (
    emails.length !== 1 ||
    passwords.length !== 1
  ) {
    return null;
  }

  const rawEmail = emails[0];
  const password = passwords[0];

  if (
    typeof rawEmail !== "string" ||
    typeof password !== "string"
  ) {
    return null;
  }

  const email = rawEmail.trim();

  if (
    email.length === 0 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+$/.test(email) ||
    password.length === 0 ||
    password.length > 1024
  ) {
    return null;
  }

  return {
    email,
    password,
  };
}
