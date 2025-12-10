import { Application } from 'express';
import swaggerJsdoc, { SwaggerDefinition } from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import path from 'path';

// Swagger imports
import { default as authUserSwagger } from '../modules/user-auth/swagger';
import { default as auditTrailSwagger } from '../modules/audit-trail/swagger';
import { default as bankAccountSwagger } from '../modules/bank-account/swagger';
import { default as cashPositionSwagger } from '../modules/cash-position/swagger';
import { default as currencySwagger } from '../modules/currency/swagger';
import { default as forecastDetailSwagger } from '../modules/forecast-detail/swagger';
import { default as forecastScenarioSwagger } from '../modules/forecast-scenario/swagger';
import { default as legalEntitySwagger } from '../modules/legal-entity/swagger';
import { default as shortTermDebtSwagger } from '../modules/short-term-debt/swagger';
import { default as shortTermInvestmentSwagger } from '../modules/short-term-investment/swagger';
import { default as transactionSwagger } from '../modules/transaction/swagger';
import { default as userSwagger } from '../modules/user/swagger';

const mergeSwaggerConfigurations = (): SwaggerDefinition => {
  const allConfigs = [
    authUserSwagger,
		auditTrailSwagger,
		bankAccountSwagger,
		cashPositionSwagger,
		currencySwagger,
		forecastDetailSwagger,
		forecastScenarioSwagger,
		legalEntitySwagger,
		shortTermDebtSwagger,
		shortTermInvestmentSwagger,
		transactionSwagger,
		userSwagger
  ];

  // Merge all paths
  const mergedPaths = {};
  const mergedSchemas = {};

  allConfigs.forEach(config => {
    if (config.paths) {
      Object.assign(mergedPaths, config.paths);
    }
    if (config.components?.schemas) {
      Object.assign(mergedSchemas, config.components.schemas);
    }
  });

  // Create the merged configuration
  const mergedConfig: SwaggerDefinition = {
    openapi: '3.0.0',
    info: {
      title: 'undefined API Documentation',
      version: '1.0.0',
      description: 'Comprehensive API documentation for the undefined application.',
      contact: {
        name: 'API Support',
        email: 'support@sample.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 8000}`,
        description: 'Development server',
      }
    ],
    tags: [],
    paths: mergedPaths,
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'JWT Authorization header using the Bearer scheme. Example: "Authorization: Bearer {token}"'
        },
      },
      schemas: mergedSchemas,
    },
    security: [{ bearerAuth: [] }],
  };

  return mergedConfig;
};

// Get the merged swagger configuration from separate files
const mergedSwaggerDefinition = mergeSwaggerConfigurations();

const options = {
  definition: mergedSwaggerDefinition,
  apis: ['./src/controller/*.ts', './src/areas/**/controller/*.ts'],
};

const specs = swaggerJsdoc(options);

export const setupSwagger = (app: Application) => {
  app.use('/documentation', swaggerUi.serve, swaggerUi.setup(specs, {
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info { margin-bottom: 20px }
      .swagger-ui .scheme-container { background: #fafafa; padding: 15px; border-radius: 4px; margin-bottom: 20px }
    `,
    customSiteTitle: 'API Documentation',
    customfavIcon: '/favicon.ico',
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      filter: true,
      tryItOutEnabled: true,
    },
  }));

  // Add a JSON endpoint for the swagger definition
  app.get('/api-docs.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(specs);
  });
};