import { IRefreshTokenRepository } from "../interfaces/repositories/refresh-token-repository.interface";
import { RefreshToken, RefreshTokenDocument } from "../models/refresh-token.model";

export class RefreshTokenRepository implements IRefreshTokenRepository {
  async create(data: {
    userId: string;
    tokenHash: string;
    expiresAt: Date;
  }): Promise<void> {
    await RefreshToken.create(data);
  }

  async findByTokenHash(tokenHash: string): Promise<RefreshTokenDocument | null> {
    return RefreshToken.findOne({ tokenHash });
  }

  async deleteByTokenHash(tokenHash: string): Promise<void> {
    await RefreshToken.deleteOne({ tokenHash });
  }
}