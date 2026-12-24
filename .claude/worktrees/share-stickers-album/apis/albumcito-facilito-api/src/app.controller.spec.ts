import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
  describe('root', () => {
    it('should return "Albumcito Facilito API"', () => {
      const appService = new AppService();
      const appController = new AppController(appService);
      expect(appController.getHello()).toBe('Albumcito Facilito API');
    });
  });
});
