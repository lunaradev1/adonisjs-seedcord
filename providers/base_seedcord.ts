import { BaseCommand } from "@adonisjs/core/ace";
import { STUBS_PATH } from "#config/paths";

export default abstract class BaseSeedcordCommand extends BaseCommand {
  async scaffoldFile(file: string, args: Record<string, unknown> = {}) {
    const fileName = file.endsWith(".stub") ? file : `${file}.stub`;

    const codemods = await this.createCodemods();
    await codemods.makeUsingStub(STUBS_PATH, fileName, args);
  }
}
