import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import routes from './routes';
import { clientManager, redisClient, morganMiddleware, Logger } from '@multi-tenant/shared';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morganMiddleware);

// Routes

// Routes
app.use('/api', routes);

app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'IDP' });
});

if (require.main === module) {
    (async () => {
        try {
            await redisClient.connect();
            app.listen(PORT, () => {
                Logger.info(`IDP Service running on port ${PORT}`);
            });
        } catch (err) {
            Logger.error('Failed to start IDP Service', err);
            process.exit(1);
        }
    })();
}

export default app;
