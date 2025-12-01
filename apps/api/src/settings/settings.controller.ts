import { Controller, Get, Put, Body, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SettingsService } from './settings.service';

interface RequestWithUser extends Request {
  user: {
    userId: string;
    email: string;
    role: string;
  };
}

@Controller('settings')
@UseGuards(JwtAuthGuard)
export class SettingsController {
  constructor(private settingsService: SettingsService) {}

  @Get()
  async getSettings(@Request() req: RequestWithUser) {
    return this.settingsService.getSettings(req.user.userId);
  }

  @Put()
  async updateSettings(@Request() req: RequestWithUser, @Body() data: any) {
    return this.settingsService.updateSettings(req.user.userId, data);
  }

  @Put('theme')
  async updateTheme(
    @Request() req: RequestWithUser,
    @Body() data: { currentTheme: string; customThemeColors?: string }
  ) {
    return this.settingsService.updateTheme(req.user.userId, data);
  }

  @Put('reader')
  async updateReaderSettings(
    @Request() req: RequestWithUser,
    @Body() data: {
      readerFontFamily?: string;
      readerFontSize?: number;
      readerLineHeight?: number;
      readerBackground?: string;
      readerTextColor?: string;
      readerWidth?: string;
    }
  ) {
    return this.settingsService.updateReaderSettings(req.user.userId, data);
  }
}
