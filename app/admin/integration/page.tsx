import {
  requirePageRole,
} from "../../../lib/auth/guards";

import LearningAvailability
  from "../../../components/integration/LearningAvailability";

export const dynamic = "force-dynamic";

export default async function AdminIntegrationPage() {
  await requirePageRole(["admin"]);

  return <LearningAvailability role="admin" />;
}