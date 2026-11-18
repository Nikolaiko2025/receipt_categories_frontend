import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

import { generateApi } from 'swagger-typescript-api';

const output = resolve(process.cwd(), './src/api');

// Кодогенерация клиента веб-сервиса по OpenAPI (Swagger) бэкенда
await generateApi({
  fileName: 'Api.ts',
  output,
  url: 'http://localhost:8000/openapi.json',
  httpClientType: 'axios',
  hooks: {
    onFormatRouteName: (routeInfo) =>
      routeInfo.operationId.split('_api_')[0].replace(/_([a-z])/g, (_, c) => c.toUpperCase()),
    onFormatTypeName: (typeName) => (typeName.startsWith('Body') ? typeName.split('Api')[0] : typeName),
  },
});

// убрать комментарии из Api.ts (оставить только директивы eslint/tslint/ts-nocheck в начале)
const file = resolve(output, 'Api.ts');
const code = readFileSync(file, 'utf-8')
  .replace(/^[ \t]*\/\*(?!\s*(eslint|tslint))[\s\S]*?\*\/[ \t]*\r?\n/gm, '')
  .replace(/\n{3,}/g, '\n\n');
writeFileSync(file, code);
