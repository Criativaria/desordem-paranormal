import axios from "axios";

export class ApiDesordemParanormal {
  public static async getPages(
    quantity: string,
    paginationapcontinue: string = "",
    paginationcontinue: string = "",
  ) {
    try {
      const response = await axios.get(
        `https://ordemparanormal.fandom.com/api.php?action=query&format=json&list=allpages&aplimit=${quantity}&apcontinue=${paginationapcontinue}&continue=${paginationcontinue}`,
      );
      return response;
    } catch (error) {
      console.log(error, " na allPages da API");
    }
  }

  public static async getPage(pageName: string) {
    try {
      const response = await axios.get(
        `https://ordemparanormal.fandom.com/api.php?action=parse&format=json&page=${pageName}`,
      );

      return response;
    } catch (error) {
      console.log(error, " na GetPage");
    }
  }
}
