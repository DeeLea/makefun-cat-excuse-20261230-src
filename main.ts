import { writeFileSync, mkdirSync } from "fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/output.txt", "I did not knock it over; I merely tested gravity, and gravity, as usual, passed with flying colors.\n");
