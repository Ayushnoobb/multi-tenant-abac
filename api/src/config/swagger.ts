import swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Multi-Tenant SaaS API',
            version: '1.0.0',
            description: 'API documentation for the Multi-Tenant SaaS Backend',
        },
        servers: [
            {
                url: 'http://localhost:3002',
                description: 'Local Development Server',
            },
            {
                url: 'https://api.example.com',
                description: 'Production Server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ['./src/features/**/*.routes.ts', './src/features/**/*.controller.ts'], // Scan routes and controllers
};

export const swaggerSpec = swaggerJsdoc(options);
