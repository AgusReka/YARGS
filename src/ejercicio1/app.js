import yargs from "yargs";
import { hideBin } from "yargs/helpers";

const argv = yargs(hideBin(process.argv))
  .option("nombre", { type: "string" })
  .option("edad", { type: "number" }).argv;

console.log(`Hola ${argv.nombre}, tenés ${argv.edad}`);
