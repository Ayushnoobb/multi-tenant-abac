import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import routes from './routes';
import { tenantResolver } from '@multi-tenant/shared';
import { clientManager, redisClient, morganMiddleware, Logger } from '@multi-tenant/shared';

dotenv.config();

import { swaggerSpec } from './config/swagger';
import swaggerUi from 'swagger-ui-express';

const app = express();
const PORT = process.env.PORT || 3002;

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morganMiddleware);

// 1. Resolve Tenant for ALL traffic
app.use(tenantResolver);

// 2. Routes
app.use('/api', routes);

app.get('/health', (req, res) => {
    res.json({ status: 'ok', tenant: req.tenant?.name });
});

if (require.main === module) {
    (async () => {
        try {
            await redisClient.connect();
            app.listen(PORT, () => {
                Logger.info(`API Service running on port ${PORT}`);
            });
        } catch (err) {
            Logger.error('Failed to start API Service', err);
            process.exit(1);
        }
    })();
}

export default app;
