import { WikiRepository } from "../repository/wiki-repository";

export class WikiServiceDbToUser {
  // buscar do banco e entregar pro usuário

  public static async getWikiPages() {
    const pages = await WikiRepository.getPages();
    return pages;
  }

  public static async getWikiConnections() {
    const connection = await WikiRepository.getConnections();
    return connection;
  }

  public static async getFilteredPages(search: string) {
    const pages = await WikiRepository.getFilteredPages(search);
    return pages;
  }
}
