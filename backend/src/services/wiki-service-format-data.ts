import { Page } from "./wiki-service-api-to-db";

export class WikiServiceFormatData {
  //formatar e ajustar as infos

  public static async formatPage(page: {
    pageid: number;
    ns: number;
    title: string;
  }) {
    //formatar a pag certinho do jeito que tem que entrar no banco

    try {
      const pageObj: Page = {
        id: page.pageid,
        name: page.title,
        link: undefined,
        categories: undefined,
      };

      return pageObj;
    } catch (error) {
      console.log("erro no formatPage: ", error);
    }
  }
}
