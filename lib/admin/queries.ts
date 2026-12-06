
import "server-only";

import {
  requireRole,
  AuthorizationError,
} from "../auth/guards";

import type {
  AdminSchool,
  AdminAuditEvent,
  AdminDashboardData,
} from "./types";

const PAGE_SIZE = 200;
const MAX_SCHOOLS = 5000;
const MAX_AUDIT_EVENTS = 50;

const SAFE_ACTIONS = new Set([
  "school.created",
  "school.updated",
  "school.activated",
  "school.deactivated",
  "membership.created",
  "membership.revoked",
  "role.assigned",
  "role.revoked",
  "consent.recorded",
  "consent.revoked",
  "attendance.recorded",
  "access.denied",
]);

const SAFE_ENTITY_TYPES = new Set([
  "school",
  "membership",
  "user_role",
  "consent",
  "attendance",
  "platform",
]);

function sanitizeAction(
  action: string
): string {
  return SAFE_ACTIONS.has(action)
    ? action
    : "other_event";
}

function sanitizeEntityType(
  entityType: string
): string {
  return SAFE_ENTITY_TYPES.has(entityType)
    ? entityType
    : "other";
}

export async function getAdminDashboard():
  Promise<AdminDashboardData> {

  const { user, supabase } =
    await requireRole(["admin"]);

  const startDate = new Date();

  startDate.setUTCDate(
    startDate.getUTCDate() - 30
  );

  const [
    totalResult,
    activeResult,
    inactiveResult,
    auditCountResult,
    auditResult,
  ] = await Promise.all([

    supabase
      .from("schools")
      .select("id", {
        count: "exact",
        head: true,
      }),

    supabase
      .from("schools")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq("is_active", true),

    supabase
      .from("schools")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq("is_active", false),

    supabase
      .from("audit_logs")
      .select("id", {
        count: "exact",
        head: true,
      })
      .gte(
        "created_at",
        startDate.toISOString()
      ),

    supabase
      .from("audit_logs")
      .select(
        "id, action, entity_type, created_at"
      )
      .order("created_at", {
        ascending: false,
      })
      .order("id", {
        ascending: false,
      })
      .limit(MAX_AUDIT_EVENTS),

  ]);

  if (
    totalResult.error ||
    activeResult.error ||
    inactiveResult.error ||
    auditCountResult.error ||
    auditResult.error
  ) {
    throw new Error(
      "Unable to retrieve platform information"
    );
  }

  if (
    totalResult.count === null ||
    activeResult.count === null ||
    inactiveResult.count === null ||
    auditCountResult.count === null
  ) {
    throw new Error(
      "Platform statistics unavailable"
    );
  }

  const schools: AdminSchool[] = [];

  for (
    let offset = 0;
    offset < MAX_SCHOOLS;
    offset += PAGE_SIZE
  ) {

    const { data, error } =
      await supabase
        .from("schools")
        .select(
          "id, name, school_code, city, state, is_active, created_at"
        )
        .order("id")
        .range(
          offset,
          offset + PAGE_SIZE - 1
        );

    if (error || !data) {
      throw new Error(
        "Unable to retrieve school directory"
      );
    }

    for (const school of data) {
      schools.push({
        id: school.id,
        name: school.name,
        schoolCode: school.school_code,
        city: school.city,
        state: school.state,
        isActive: school.is_active,
        createdAt: school.created_at,
      });
    }

    if (data.length < PAGE_SIZE) {
      break;
    }
  }

  schools.sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  const auditEvents: AdminAuditEvent[] =
    (auditResult.data ?? []).map(
      (event) => ({
        id: event.id,
        action: sanitizeAction(
          event.action
        ),
        entityType: sanitizeEntityType(
          event.entity_type
        ),
        createdAt: event.created_at,
      })
    );

  // Recheck the authenticated account
  // and admin role before returning data.

  const {
    user: currentUser,
  } = await requireRole(["admin"]);

  if (currentUser.id !== user.id) {
    throw new AuthorizationError(403);
  }

  return {
    summary: {
      totalSchools: totalResult.count,

      activeSchools: activeResult.count,

      inactiveSchools:
        inactiveResult.count,

      auditEventsLast30Days:
        auditCountResult.count,
    },

    schools,

    auditEvents,

    schoolDirectoryTruncated:
      totalResult.count > schools.length,
  };
}
