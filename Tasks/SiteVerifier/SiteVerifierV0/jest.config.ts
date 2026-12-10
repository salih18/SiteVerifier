import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  // Prefer the .ts sources over any compiled .js left next to them by `npm run build`.
  moduleFileExtensions: ['ts', 'js', 'json', 'node'],
  moduleNameMapper: {
    '^azure-pipelines-task-lib/task$': '<rootDir>/__mocks__/azure-pipelines-task-lib.ts',
  },
};

export default config;
