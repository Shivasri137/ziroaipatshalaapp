import {
  apiResponse,
  apiError,
} from "../../../lib/api/responses";

import {
  validateQueryParameters,
} from "../../../lib/api/validation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    validateQueryParameters(request);

    const configured = Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    );

    return apiResponse(
      {
        status: configured
          ? "healthy"
          : "configuration_pending",

        application: "ZIRO AI PATASHALA",

        module: "Platform Management",

        supabaseConfigured: configured,

        databaseConnectivityVerified: false,

        checkType: "configuration_only",

        timestamp: new Date().toISOString(),
      },
      configured ? 200 : 503
    );

  } catch (error) {
    return apiError(
      error,
      "Health check unavailable"
    );
  }
}