import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async getSettings(userId: string) {
    let settings = await this.prisma.userSettings.findUnique({
      where: { userId },
    });

    // Create default settings if they don't exist
    if (!settings) {
      settings = await this.prisma.userSettings.create({
        data: { userId },
      });
    }

    return settings;
  }

  async updateSettings(userId: string, data: any) {
    // Ensure settings exist
    await this.getSettings(userId);

    return this.prisma.userSettings.update({
      where: { userId },
      data,
    });
  }

  async updateTheme(
    userId: string,
    data: { currentTheme: string; customThemeColors?: string }
  ) {
    await this.getSettings(userId);

    return this.prisma.userSettings.update({
      where: { userId },
      data: {
        currentTheme: data.currentTheme,
        customThemeColors: data.customThemeColors,
      },
    });
  }

  async updateReaderSettings(
    userId: string,
    data: {
      readerFontFamily?: string;
      readerFontSize?: number;
      readerLineHeight?: number;
      readerBackground?: string;
      readerTextColor?: string;
      readerWidth?: string;
    }
  ) {
    await this.getSettings(userId);

    return this.prisma.userSettings.update({
      where: { userId },
      data,
    });
  }
}
