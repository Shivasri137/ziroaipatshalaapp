
import "server-only";

import { requireRole } from "../auth/guards";

import type {
  AttendanceSummary,
  ConsentStatus,
  LinkStatus,
  ParentChild,
  ParentDashboardData,
} from "./types";

function calculateAttendance(
  records: { status: string }[]
): AttendanceSummary {
  const present = records.filter(
    (record) => record.status === "present"
  ).length;

  const absent = records.filter(
    (record) => record.status === "absent"
  ).length;

  const late = records.filter(
    (record) => record.status === "late"
  ).length;

  const excused = records.filter(
    (record) => record.status === "excused"
  ).length;

  const counted = present + absent + late;

  return {
    total: records.length,
    present,
    absent,
    late,
    excused,
    percentage:
      counted > 0
        ? Math.round(
            ((present + late) / counted) * 100
          )
        : null,
  };
}

export async function getParentDashboard():
  Promise<ParentDashboardData> {

  const { user, supabase } =
    await requireRole(["parent"]);

  // Retrieve only the authenticated parent's profile.

  const {
    data: parentProfile,
    error: profileError,
  } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError) {
    throw new Error(
      "Unable to retrieve parent profile"
    );
  }

  // Retrieve only links belonging to this parent.

  const {
    data: links,
    error: linksError,
  } = await supabase
    .from("parent_student_links")
    .select(
      "student_id, relationship, status"
    )
    .eq("parent_id", user.id)
    .order("created_at", {
      ascending: false,
    });

  if (linksError) {
    throw new Error(
      "Unable to retrieve child relationships"
    );
  }

  const children: ParentChild[] = [];

  for (const link of links ?? []) {
    const child: ParentChild = {
      studentId: link.student_id,
      fullName: null,
      relationship: link.relationship,
      linkStatus: link.status as LinkStatus,
      consentStatus: "not_recorded",
      gradeLevel: null,
      learningTrack: null,
      attendance: null,
      accessAvailable: false,
    };

    // Read consent records belonging to this
    // authenticated parent-child relationship.

    const {
      data: latestConsent,
      error: consentError,
    } = await supabase
      .from("consent_records")
      .select("granted, recorded_at")
      .eq("parent_id", user.id)
      .eq("student_id", link.student_id)
      .eq(
        "consent_type",
        "parent_dashboard_access"
      )
      .order("recorded_at", {
        ascending: false,
      })
      .limit(1)
      .maybeSingle();

    if (consentError) {
      throw new Error(
        "Unable to verify consent status"
      );
    }

    if (latestConsent) {
      // Check all records sharing the latest timestamp.
      // A conflicting denial must override a grant.

      const {
        data: currentRecords,
        error: currentConsentError,
      } = await supabase
        .from("consent_records")
        .select("granted")
        .eq("parent_id", user.id)
        .eq("student_id", link.student_id)
        .eq(
          "consent_type",
          "parent_dashboard_access"
        )
        .eq(
          "recorded_at",
          latestConsent.recorded_at
        );

      if (currentConsentError) {
        throw new Error(
          "Unable to verify current consent"
        );
      }

      child.consentStatus =
        currentRecords?.length &&
        currentRecords.every(
          (record) => record.granted === true
        )
          ? "granted"
          : "revoked";
    }

    // Do not retrieve student details unless
    // both the relationship and consent permit it.

    if (
      child.linkStatus !== "verified" ||
      child.consentStatus !== "granted"
    ) {
      children.push(child);
      continue;
    }

    const {
      data: student,
      error: studentError,
    } = await supabase
      .from("student_profiles")
      .select(
        "id, grade_level, learning_track"
      )
      .eq("id", link.student_id)
      .maybeSingle();

    if (studentError) {
      throw new Error(
        "Unable to retrieve student details"
      );
    }

    // RLS may deny access even if the application
    // previously observed a verified relationship.

    if (!student) {
      children.push(child);
      continue;
    }

    const {
      data: studentProfile,
      error: studentProfileError,
    } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", link.student_id)
      .maybeSingle();

    if (studentProfileError) {
      throw new Error(
        "Unable to retrieve student profile"
      );
    }

    if (!studentProfile) {
      children.push(child);
      continue;
    }

    // Limit attendance reporting to the
    // previous 30 calendar days including today.

    const today = new Date();
    const startDate = new Date(today);

    startDate.setUTCDate(
      startDate.getUTCDate() - 29
    );

    const {
      data: attendance,
      error: attendanceError,
    } = await supabase
      .from("attendance")
      .select("status")
      .eq("student_id", link.student_id)
      .gte(
        "attendance_date",
        startDate.toISOString().slice(0, 10)
      )
      .lte(
        "attendance_date",
        today.toISOString().slice(0, 10)
      );

    if (attendanceError) {
      throw new Error(
        "Unable to retrieve attendance"
      );
    }

    child.fullName = studentProfile.full_name;
    child.gradeLevel = student.grade_level;
    child.learningTrack = student.learning_track;
    child.attendance = calculateAttendance(
      attendance ?? []
    );

    child.accessAvailable = true;

    children.push(child);
  }

  const percentages = children
    .map(
      (child) => child.attendance?.percentage
    )
    .filter(
      (value): value is number =>
        typeof value === "number"
    );

  return {
    parentName:
      parentProfile?.full_name ?? "Parent",

    children,

    summary: {
      linkedChildren: children.filter(
        (child) => child.linkStatus !== "revoked"
      ).length,

      verifiedChildren: children.filter(
        (child) => child.linkStatus === "verified"
      ).length,

      accessibleChildren: children.filter(
        (child) => child.accessAvailable
      ).length,

      pendingLinks: children.filter(
        (child) => child.linkStatus === "pending"
      ).length,

      averageAttendance:
        percentages.length > 0
          ? Math.round(
              percentages.reduce(
                (sum, value) => sum + value,
                0
              ) / percentages.length
            )
          : null,
    },
  };
}
