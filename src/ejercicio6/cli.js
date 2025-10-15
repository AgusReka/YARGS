import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { division, multiplicacion, resta, suma } from "./math.js";
import fs from "fs";
import path from "path";
// Comando saludar
yargs(hideBin(process.argv))
  .command({
    command: "saludar",
    builder: {
      nombre: {
        alias: "n",
        demandOption: true,
        type: "string",
      },
    },
    handler: (argv) => {
      console.log(`Hola, ${argv.nombre}`);
    },
  })
  .command({
    command: "despedir",
    describe: "Mostrar despedida personalizada",
    builder: {
      nombre: {
        demandOption: true,
        alias: "n",
        type: "string",
      },
    },
    handler: (argv) => {
      console.log(`Adiós, ${argv.nombre}`);
    },
  })
  .command({
    command: "calcular",
    describe: "Realizar una operación matemática",
    builder: {
      operacion: {
        describe: "Operación a realizar",
        demandOption: true,
        alias: "o",
        type: "string",
      },
      n1: {
        describe: "Primer número",
        demandOption: true,
        type: "number",
      },
      n2: {
        describe: "Segundo número",
        demandOption: true,
        type: "number",
      },
    },

    handler: (argv) => {
      let resultado;
      switch (argv.operacion) {
        case "suma":
          resultado = suma(argv.n1, argv.n2);
          break;
        case "resta":
          resultado = resta(argv.n1, argv.n2);
          break;
        case "multiplicacion":
          resultado = multiplicacion(argv.n1, argv.n2);
          break;
        case "division":
          if (argv.n2 == 0) {
            console.error("No se puede dividir por 0");
            return;
          }
          resultado = division(argv.n1, argv.n2);
          break;
        default:
          throw new Error("La operacion no es valida");
      }
      console.log(`Resultado: ${resultado}`);
    },
  })
  .command({
    command: "leer-json",
    describe: "Leer y mostrar contenido de archivo JSON",
    builder: {
      archivo: {
        describe: "Ruta del archivo JSON",
        demandOption: true,
        alias: "a",
        type: "string",
      },
    },
    handler: (argv) => {
      const filePath = path.resolve(argv.archivo);
      fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
          console.error("Error al leer el archivo:", err.message);
          return;
        }
        try {
          const json = JSON.parse(data);
          console.log("Contenido del JSON:", json);
        } catch (parseErr) {
          console.error("Error al parsear el JSON:", parseErr.message);
        }
      });
    },
  })
  .help()
  .parse();
