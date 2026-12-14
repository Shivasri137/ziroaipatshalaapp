import {
  requirePageRole,
} from "../../../lib/auth/guards";

import LearningAvailability
  from "../../../components/integration/LearningAvailability";

export const dynamic = "force-dynamic";

export default async function SchoolLearningPage() {
  await requirePageRole(["school"]);

  return <LearningAvailability role="school" />;
}