export interface DashboardData {
  customers: number;
  conversations: number;
  messages: number;
  aiStatus: string;
}

export interface DashboardResponse {
  success: boolean;
  data: DashboardData;
}