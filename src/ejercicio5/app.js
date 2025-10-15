import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { getConfig } from "./config";

const argv = yargs(hideBin(process.argv)).option("saludo", {
  type: "string",
  demandOption: true,
}).argv;

const config = getConfig();

console.log(`Servidor corriendo en el puerto ${config.port}(modo ${config.port}): Hola ${argv.saludo}!`);
