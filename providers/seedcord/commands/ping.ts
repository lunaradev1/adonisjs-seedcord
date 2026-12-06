import { BuilderComponent, RegisterCommand } from "@seedcord/gateway";

@RegisterCommand()
export class PingCommand extends BuilderComponent<"command"> {
  constructor() {
    super("command");

    this.instance.setName("ping").setDescription("Check if the bot is alive");
  }
}
