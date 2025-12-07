import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn((key: string) => {
              if (key === 'app.name') return 'Test API';
              if (key === 'app.version') return '0.1.0';
              return undefined;
            }),
          },
        },
      ],
    }).compile();

    appController = module.get<AppController>(AppController);
  });

  describe('getStatus', () => {
    it('should return configured metadata', () => {
      const status = appController.getStatus();
      expect(status.name).toBe('Test API');
      expect(status.version).toBe('0.1.0');
      expect(status.uptime).toBeDefined();
      expect(status.environment).toBeDefined();
    });
  });
});
