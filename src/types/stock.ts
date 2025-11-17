export interface Stock {
  id: number;
  name: string;
  date: string;
  openValue: number;
  closeValue: number;
  volume: number;
  companyId: number;
}

export interface CreateStockRequest {
  name: string;
  date: string;
  openValue: number;
  closeValue: number;
  volume: number;
  companyId: number;
}
