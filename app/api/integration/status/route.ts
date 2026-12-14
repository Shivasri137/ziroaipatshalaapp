import {
  requireIntegrationUser,
} from "../../../../lib/integration/authorization";

import {
  getIntegrationStatus,
} from "../../../../lib/integration/availability";

import {
  integrationResponse,
  integrationError,
  rejectQueryParameters,
} from "../../../../lib/integration/responses";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { role } =
      await requireIntegrationUser();

    const invalidQuery =
      rejectQueryParameters(request);

    if (invalidQuery) {
      return invalidQuery;
    }

    return integrationResponse({
      success: true,
      integration: getIntegrationStatus(role),
    });
  } catch (error) {
    return integrationError(error);
  }
}