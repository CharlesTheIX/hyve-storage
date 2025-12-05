import readline from "readline";
import { minioController } from "hyve-minio";

export default async (opts: any) => {
  console.log("Starting REPL... Type 'exit' to quit.");

  const { auto, confirm } = opts;
  const rl = readline.createInterface({
    prompt: "Hyve ⚡ ",
    input: process.stdin,
    output: process.stdout,
  });

  rl.prompt();
  rl.on("line", async (line) => {
    const [command, ...args] = line.trim().split(" ");

    try {
      switch (command) {
        case "minio":
          await minioController(args, { auto, confirm });
          break;

        case "exit":
          rl.close();
          return;

        case "":
          break;

        default:
          console.log(`Unknown command: '${command}'`);
      }
    } catch (err) {
      console.error("Error:", err);
    }

    rl.prompt();
  });

  rl.on("close", () => {
    console.log("Exiting REPL...");
    process.exit(0);
  });
};
