import { SlashHandler, SlashRoute } from "@seedcord/gateway";

@SlashRoute("ping")
export class PingHandler extends SlashHandler<"ping"> {
  async execute() {
    await this.reply("Pong!");
  }
}
