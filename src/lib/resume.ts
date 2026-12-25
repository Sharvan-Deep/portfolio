import fs from "node:fs";
import path from "node:path";
import { RESUME_FILENAME } from "@/data/portfolio";

export function isResumePdfAvailable(): boolean {
  try {
    const filePath = path.join(process.cwd(), "public", RESUME_FILENAME);
    return fs.existsSync(filePath);
  } catch {
    return false;
  }
}
