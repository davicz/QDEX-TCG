import { dashboardHighlights, dashboardQuickActions, dashboardSnapshot } from "../mock";

export function useDashboardData() {
  return {
    snapshot: dashboardSnapshot,
    quickActions: dashboardQuickActions,
    highlights: dashboardHighlights,
  };
}
