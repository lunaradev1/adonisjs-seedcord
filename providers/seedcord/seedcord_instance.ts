import { join } from "node:path";
import { Seedcord } from "@seedcord/gateway";
import { GatewayIntentBits } from "discord.js";
import env from "#start/env";

const { dirname } = import.meta;

function arrayFromEnv<ArrayType>(envVar: Parameters<typeof env.get>[0]): ArrayType[] {
  const value = env.get(envVar);
  return value ? (value.split(",") as ArrayType[]) : [];
}

function pathFromDirname(relativePath: string) {
  return join(dirname, relativePath);
}

export default new Seedcord({
  bot: {
    clientOptions: {
      intents: [GatewayIntentBits.Guilds],
    },
    commands: {
      path: pathFromDirname("commands"),
      guilds: env.get("NODE_ENV") === "development" ? arrayFromEnv("TESTING_GUILD_IDS") : undefined,
    },
    events: {
      path: null,
    },
    interactions: {
      path: pathFromDirname("handlers"),
    },
  },
  notifications: {
    developerUsername: "<YOUR_DEVELOPER_USERNAME>",
  },
  ownerIds: arrayFromEnv("OWNER_IDS"),
  subscribers: {
    path: null,
  },
  server: {
    port: false, // Required, our app will be the server. Not the bot.
  },
});
