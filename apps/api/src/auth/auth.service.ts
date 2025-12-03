import { Injectable, UnauthorizedException, ConflictException, BadRequestException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { ensureSharpEndDemoProject } from '../demo/sharpEndDemo';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async signup(email: string, password: string, name?: string) {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: { email, passwordHash, name, role: 'writer' },
    });

    await ensureSharpEndDemoProject(this.prisma, user.id);

    const token = this.jwtService.sign({ sub: user.id, email: user.email, role: user.role });

    return {
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
      token,
    };
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    await ensureSharpEndDemoProject(this.prisma, user.id);

    const token = this.jwtService.sign({ sub: user.id, email: user.email, role: user.role });

    return {
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
      token,
    };
  }

  async validateUser(userId: string) {
    return this.prisma.user.findUnique({ where: { id: userId } });
  }

  async getUserProjects(userId: string) {
    return this.prisma.project.findMany({
      where: { userId, status: 'active' },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async createProject(userId: string, title: string, description?: string) {
    const activeCount = await this.prisma.project.count({
      where: { userId, status: 'active', demoProjectKey: null },
    });

    if (activeCount >= 3) {
      throw new BadRequestException('Maximum 3 active projects allowed. Archive a project first.');
    }

    return this.prisma.project.create({
      data: { userId, title, description },
    });
  }

  private async ensureProjectOwnership(userId: string, projectId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, userId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async getProject(userId: string, projectId: string) {
    return this.ensureProjectOwnership(userId, projectId);
  }

  async updateProject(
    userId: string,
    projectId: string,
    data: { title?: string; description?: string | null }
  ) {
    await this.ensureProjectOwnership(userId, projectId);

    const updateData: { title?: string; description?: string | null } = {};

    if (data.title !== undefined) {
      const trimmed = data.title.trim();
      if (!trimmed) {
        throw new BadRequestException('Project title cannot be empty.');
      }
      updateData.title = trimmed;
    }

    if (data.description !== undefined) {
      const nextDescription = data.description?.trim?.() ?? '';
      updateData.description = nextDescription.length ? nextDescription : null;
    }

    if (!Object.keys(updateData).length) {
      throw new BadRequestException('No project fields were provided for update.');
    }

    return this.prisma.project.update({
      where: { id: projectId },
      data: updateData,
    });
  }
}
