import {
  disabledStorageOperation,
} from "../../../../lib/storage/disabled";

export const dynamic = "force-dynamic";

export async function POST() {
  return disabledStorageOperation("upload");
}