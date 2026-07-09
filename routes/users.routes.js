import { Router } from 'express';
import { getusers, getusersbyid, updateuser, deleteuser } from '../controllers/user.controller.js';
import authorize from '../middlewares/auth.middleware.js';
import owner from '../middlewares/owner.middleware.js';
import { signup } from '../controllers/auth.controller.js';

const usersRouter = Router();


usersRouter.get('/', authorize, owner, getusers);

usersRouter.get('/:id', authorize, getusersbyid);

usersRouter.post('/signup', signup);

usersRouter.put('/:id', authorize, updateuser);

usersRouter.delete('/:id', authorize, deleteuser);


export default usersRouter;