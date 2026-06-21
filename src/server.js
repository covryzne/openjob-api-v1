import "dotenv/config";
import createServer from "./server/index.js";
import userRouter from "./services/users/routes/index.js";
import authenticationRouter from "./services/authentications/routes/index.js";
import companyRouter from "./services/companies/routes/index.js";
import categoryRouter from "./services/categories/routes/index.js";

const routes = [
  { path: "/users", router: userRouter },
  { path: "/authentications", router: authenticationRouter },
  { path: "/companies", router: companyRouter },
  { path: "/categories", router: categoryRouter },
];

const app = createServer(routes);

const HOST = process.env.HOST || "localhost";
const PORT = process.env.PORT || 3000;

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
