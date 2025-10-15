import yargs from "yargs";
import { hideBin } from "yargs/helpers";

const argv = yargs(hideBin(process.argv))
  .option("nombre", { type: "string", demandOption: true })
  .option("edad", { type: "number", demandOption: true })
  .check((argv) => {
    if (!argv.edad > 0) {
      throw new Error("La edad debe ser mayor que 0");
    }
    return true;
  }).argv;

console.log(`Hola ${argv.nombre}, tenés ${argv.edad}`);
