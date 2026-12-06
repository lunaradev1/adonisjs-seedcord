import type { ApplicationService } from "@adonisjs/core/types";
import seedcordInstance from "./seedcord_instance.js";

export default class SeedcordProvider {
  constructor(protected app: ApplicationService) {}

  /**
   * Register bindings to the container
   */
  register() {
    this.app.container.singleton("seedcord", () => seedcordInstance);
  }

  /**
   * The process has been started
   */
  async ready() {
    if (this.app.getMode() !== "run") return;
    if (this.app.getEnvironment() !== "web") return;

    const seedcord = await this.getSeedcord();
    await seedcord.start();
  }

  private async getSeedcord() {
    return this.app.container.make("seedcord");
  }
}

// DO NOT REMOVE, this is required for TypeScript to recognize the container binding for seedcord.
declare module "@adonisjs/core/types" {
  interface ContainerBindings {
    seedcord: typeof seedcordInstance;
  }
}
