import { RefreshTokenDocument } from "../../models/refresh-token.model";

export interface IRefreshTokenRepository {
  create(data: {
    userId: string;
    tokenHash: string;
    expiresAt: Date;
  }): Promise<void>;

  findByTokenHash(tokenHash: string): Promise<RefreshTokenDocument | null>;

  deleteByTokenHash(tokenHash: string): Promise<void>;
}