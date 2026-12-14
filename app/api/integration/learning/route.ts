import {
  requireLearningReportUser,
} from "../../../../lib/integration/authorization";

import {
  getUnavailableLearningData,
} from "../../../../lib/integration/availability";

import {
  integrationResponse,
  integrationError,
  rejectQueryParameters,
} from "../../../../lib/integration/responses";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await requireLearningReportUser();

    const invalidQuery =
      rejectQueryParameters(request);

    if (invalidQuery) {
      return invalidQuery;
    }

    return integrationResponse(
      {
        success: false,
        error:
          "Verified learning records are not available",
        learning: getUnavailableLearningData(),
      },
      503
    );
  } catch (error) {
    return integrationError(error);
  }
}