import {
  disabledStorageOperation,
} from "../../../../lib/storage/disabled";

export const dynamic = "force-dynamic";

export async function DELETE() {
  return disabledStorageOperation("delete");
}