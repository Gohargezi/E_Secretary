import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import api from './routes/api.js';
import web from './routes/web.js';
import{authUser} from './controllers/auth.middleware.js'
import session from 'express-session';



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(session({
  secret: '123',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24*60*60*1000 }
}));
app.use(express.urlencoded({ extended: true })); 
app.use(express.json());
app.use(authUser);
app.use(express.static(path.join(__dirname, '../public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/api', api);
app.use('/' , web);

export default app;


