import { marketAlerts, marketMovers } from "../mock";

export function useMarketData() {
  return {
    movers: marketMovers,
    alerts: marketAlerts,
  };
}
