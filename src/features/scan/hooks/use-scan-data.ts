import { scanCandidate, scanGuidance } from "../mock";

export function useScanData() {
  return {
    guidance: scanGuidance,
    candidate: scanCandidate,
  };
}
