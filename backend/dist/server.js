import express from 'express';
import { port } from './config/serviceport.js';
const app = express();
app.listen(port, () => {
    console.log(`Server running on ${port}`);
});
//# sourceMappingURL=server.js.map