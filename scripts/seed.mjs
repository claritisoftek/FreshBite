import { recipes, settings } from "../public/js/model.js";
import { writeFileSync } from "node:fs";
const json = JSON.stringify({ settings, recipes }).replaceAll("'", "''");
writeFileSync(
  "seed.sql",
  "INSERT INTO freshbite_catalog (id,revision,body) VALUES (1,1,'" +
    json +
    "') ON CONFLICT (id) DO NOTHING;\n",
);
