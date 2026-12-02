import { existsSync } from "node:fs";
import { join } from "node:path";

export const hasCv = existsSync(join(process.cwd(), "public", "cv.pdf"));
