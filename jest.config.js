// jest.config.js

module.exports = {
  testEnvironment: 'jsdom',
  collectCoverageFrom: [
    'src/ts/**/*.ts', // Включаем ВСЕ .ts файлы в папке src/ts
    // Теперь исключаем то, что не нужно тестировать:
    '!src/ts/app.ts',
    '!src/ts/domain/Buyable.ts',
    '!src/ts/__tests__/**',
  ],
};