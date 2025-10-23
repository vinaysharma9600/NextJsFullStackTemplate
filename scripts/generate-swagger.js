import fs from 'fs';
import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'testApp API',
      version: '1.0.0',
    },
  },
  apis: [`${process.cwd()}/src/app/api/**/*.ts`], // adjust as needed
};

export const spec = swaggerJSDoc(options);
fs.writeFileSync('public/swagger.json', JSON.stringify(spec, null, 2));