import {
  requirePageRole,
} from "../../../lib/auth/guards";

import LearningAvailability
  from "../../../components/integration/LearningAvailability";

export const dynamic = "force-dynamic";

export default async function ParentLearningPage() {
  await requirePageRole(["parent"]);

  return <LearningAvailability role="parent" />;
}