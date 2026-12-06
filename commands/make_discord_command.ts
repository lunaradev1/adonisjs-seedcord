import { spawn } from "node:child_process";
import { args } from "@adonisjs/core/ace";
import BaseSeedcordCommand from "#providers/base_seedcord";

const defaultDescription = "No description provided";

export default class MakeDiscord extends BaseSeedcordCommand {
  static commandName = "make:discord-command";
  static description = "Create a new command and a handler to go with it";

  @args.string({ description: "Name of the command", required: true })
  declare name: string;

  @args.string({
    description: "Description of the command",
    required: false,
    default: defaultDescription,
  })
  description: string = defaultDescription;

  async run() {
    const tasks = this.ui.tasks();

    await tasks
      .add("Scaffold command definition", async () => {
        await this.scaffoldFile("command-definition", {
          name: this.name,
          description: this.description,
        });
        return "Definition scaffolded";
      })
      .add("Scaffold command handler", async () => {
        await this.scaffoldFile("command-handler", {
          name: this.name,
        });
        return "Handler scaffolded";
      })
      .add("Run codegen", async (task) => {
        const child = spawn("pnpm", ["exec", "seedcord", "codegen"], {
          cwd: process.cwd(),
          stdio: "inherit",
        });
        return new Promise((resolve, reject) => {
          child.on("exit", (code) => {
            if (code === 0) {
              resolve("Codegen completed");
            } else {
              reject(new Error(`Codegen failed with exit code ${code}`));
            }
          });
        })
          .then(() => "Codegen completed")
          .catch((error) => task.error(error));
      })
      .run();

    this.logger.success(`Command ${this.name} created successfully!`);
  }
}
