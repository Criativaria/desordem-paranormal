import type { page, connections } from "../dtos/wiki-types";

export interface Connection {
  name: string;
  category: string;
  nodeId: number;
}

export function getPageConnections(
  nodeId: number,
  pagesMap: Map<number, page>,
  allConnections: connections[]
): Connection[] {
  const relatedConnections = allConnections.filter(
    (c) => c.originPage === nodeId || c.targetPage === nodeId
  );

  return relatedConnections.map((conn) => {
    const connectedPageId =
      conn.originPage === nodeId ? conn.targetPage : conn.originPage;
    const connectedPage = pagesMap.get(connectedPageId);
    return {
      name: connectedPage?.name || `NODE_${connectedPageId}`,
      category: connectedPage?.categories[0] || "UNKNOWN",
      nodeId: connectedPageId,
    };
  });
}
