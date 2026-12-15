import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const envPath = resolve(dirname(fileURLToPath(import.meta.url)), "..", ".env.local");

if (!existsSync(envPath)) {
  console.error(".env.local was not found. Copy .env.example to .env.local first.");
  process.exit(1);
}

const lines = readFileSync(envPath, "utf8").split(/\r?\n/);

function readValue(key) {
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/);
    if (match && match[1] === key) {
      return match[2].trim().replace(/^(['"])(.*)\1$/, "$2");
    }
  }
  return "";
}

function upsert(key, value) {
  const index = lines.findIndex((line) =>
    new RegExp(`^\\s*${key}\\s*=`).test(line)
  );
  const nextLine = `${key}=${value}`;
  if (index >= 0) {
    lines[index] = nextLine;
  } else {
    lines.push(nextLine);
  }
}

const email = readValue("ADMIN_EMAIL").toLowerCase();
const password = readValue("ADMIN_PASSWORD");

if (!email || !password) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local before running admin:sync.");
  process.exit(1);
}

const hash = createHash("sha256").update(`${email}:${password}`).digest("hex");

upsert("NEXT_PUBLIC_ADMIN_EMAIL", email);
upsert("NEXT_PUBLIC_ADMIN_PASSWORD_HASH", hash);

writeFileSync(envPath, lines.join("\n"), "utf8");
console.log("Admin login credentials synced to .env.local.");
