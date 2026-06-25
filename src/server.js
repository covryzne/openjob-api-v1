import 'dotenv/config';
import createServer from './server/index.js';
import userRouter from './services/users/routes/index.js';
import authenticationRouter from './services/authentications/routes/index.js';
import companyRouter from './services/companies/routes/index.js';
import categoryRouter from './services/categories/routes/index.js';
import jobRouter from './services/jobs/routes/index.js';
import applicationRouter from './services/applications/routes/index.js';
import { bookmarkRouter } from './services/bookmarks/routes/index.js';
import profileRouter from './services/profiles/routes/index.js';
import documentRouter from './services/documents/routes/index.js';

const routes = [
  { path: '/users', router: userRouter },
  { path: '/authentications', router: authenticationRouter },
  { path: '/companies', router: companyRouter },
  { path: '/categories', router: categoryRouter },
  { path: '/jobs', router: jobRouter },
  { path: '/applications', router: applicationRouter },
  { path: '/bookmarks', router: bookmarkRouter },
  { path: '/profile', router: profileRouter },
  { path: '/documents', router: documentRouter },
];

const app = createServer(routes);

const HOST = process.env.HOST || 'localhost';
const PORT = process.env.PORT || 3000;

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
