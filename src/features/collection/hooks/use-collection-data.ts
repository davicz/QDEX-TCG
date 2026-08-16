import { collectionItems, collectionSummary } from "../mock";

export function useCollectionData() {
  return {
    summary: collectionSummary,
    items: collectionItems,
  };
}
