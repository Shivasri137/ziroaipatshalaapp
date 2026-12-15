
"use server";

import { redirect } from "next/navigation";

import {
  createClient,
} from "../../lib/supabase/server";

import {
  validateLoginForm,
} from "../../lib/auth/login-validation";

export async function login(
  formData: FormData
) {
  const credentials =
    validateLoginForm(formData);

  if (!credentials) {
    redirect("/login?error=invalid_input");
  }

  let authenticated = false;

  try {
    const supabase = await createClient();

    const { data, error } =
      await supabase.auth.signInWithPassword(
        credentials
      );

    authenticated = Boolean(
      !error &&
      data.user &&
      data.session
    );
  } catch {
    authenticated = false;
  }

  if (!authenticated) {
    redirect(
      "/login?error=authentication_failed"
    );
  }

  redirect("/auth/redirect");
}
