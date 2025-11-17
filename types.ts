
export interface CoinPackage {
  id: number;
  coins: number | null;
  price: number | null;
  isCustom?: boolean;
}

export interface Commenter {
  id: string;
  name: string;
  avatarUrl: string;
}
