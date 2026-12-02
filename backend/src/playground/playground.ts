import "dotenv/config";
import { WikiServiceApiToDb } from "../services/wiki-service-api-to-db";

function teste() {
  const evemai = WikiServiceApiToDb.updateDataBasePages();
  console.log(evemai);
  return evemai;
}

teste();
