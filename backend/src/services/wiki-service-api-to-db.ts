import "dotenv/config";
import { WikiDataManipulationService } from "./wiki-service-funcaodeestudo.ts";
import { WikiRepository } from "../repository/wiki-repository";
import { ApiDesordemParanormal } from "../api/wiki-op";
import { PgUpdateBase } from "drizzle-orm/pg-core";
import { WikiServiceFormatData } from "./wiki-service-format-data.ts";

export interface Page {
  id: number;
  name?: string;
  link?: string;
  categories?: string[];
  connections?: number[];
}

export interface Connection {
  originPage: number;
  targetPage: number;
}

export class WikiServiceApiToDb {
  // buscar da api e por no banco

  public static async updateDataBasePages(
    paginationapContinue: string = "",
    paginationcontinue: string = "",
  ) {
    //colocar as pages no banco
    const wikiPages = await ApiDesordemParanormal.getPages(
      "30",
      paginationapContinue,
      paginationcontinue,
    );

    if (await wikiPages?.data.query) {
      const onlyPagesArray: [
        {
          pageid: number;
          ns: number;
          title: string;
        },
      ] = await wikiPages?.data.query.allpages;

      const formatedPages: Page[] = [];

      onlyPagesArray.forEach(async (page) => {
        const formatedPage = await WikiServiceFormatData.formatPage(page);

        if (formatedPage) {
          formatedPages.push(formatedPage);
        }
      });

      await WikiRepository.updatePage(formatedPages);

      const pagination = await wikiPages?.data.continue;
      if (pagination) {
        this.updateDataBasePages(pagination.apcontinue, pagination.continue);
      }
    }
  }

  public static async updatePageConnections() {
    //colocar as connections no banco
    const allPages = await this.UpdateDataBasePages();

    console.log("processing connections", allPages.length);

    for (const page of allPages) {
      const getPageConnections = await WikiDataManipulationService.getPageLinks(
        page.html,
      );

      const connections: Connection[] = [];

      for (const entrie of getPageConnections) {
        const connection = allPages.find((page) => {
          return page.name == entrie[1];
        });

        if (!connection) {
          continue;
        }
        connections.push({
          originPage: Math.max(page.id, connection.id),
          targetPage: Math.min(page.id, connection.id),
        });
      }
      await WikiRepository.updateConnection(connections);
    }
    console.log("processei tudo");
  }
}
