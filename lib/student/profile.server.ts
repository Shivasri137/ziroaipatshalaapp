import "server-only";

import { AuthorizationError, requireRole } from "../auth/guards";
import { loadStudentProfile, type StudentProfileState } from "./profile";

export async function readCurrentStudentProfile(): Promise<StudentProfileState> {
  return loadStudentProfile(async () => {
    try {
      const { user, supabase } = await requireRole(["student"]);
      return {
        status: "student",
        async readOwnProfile() {
          const [account, enrollment] = await Promise.all([
            supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
            supabase.from("student_profiles").select("learning_track").eq("id", user.id).maybeSingle(),
          ]);
          if (account.error || enrollment.error) throw new Error("Profile unavailable");
          return { displayName: account.data?.full_name, track: enrollment.data?.learning_track };
        },
      };
    } catch (error) {
      if (error instanceof AuthorizationError) {
        return { status: error.status === 401 ? "unauthenticated" : "forbidden" };
      }
      throw error;
    }
  });
}
