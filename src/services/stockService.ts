import { Stock, CreateStockRequest } from "@/types/stock";

const API_BASE_URL = "http://localhost:8888/STOCK-SERVICE/api/stocks";

export const stockService = {
  async getAllStocks(): Promise<Stock[]> {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error("Erreur lors de la récupération des stocks");
    }
    return response.json();
  },

  async getStockById(id: number): Promise<Stock> {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    if (!response.ok) {
      throw new Error("Erreur lors de la récupération du stock");
    }
    return response.json();
  },

  async createStock(stock: CreateStockRequest): Promise<Stock> {
    const response = await fetch(API_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(stock),
    });
    if (!response.ok) {
      throw new Error("Erreur lors de la création du stock");
    }
    return response.json();
  },

  async deleteStock(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Erreur lors de la suppression du stock");
    }
  },
};
