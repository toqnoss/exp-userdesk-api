import app from "./src/app.js";
import env from "./src/config/env.js";

app.listen(env.PORT, () => {
//     Log server status
    console.log(`Server running at http://localhost:${env.PORT} in ${env.NODE_ENV} mode`)
})