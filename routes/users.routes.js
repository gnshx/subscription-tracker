import { Router } from 'express';
import { getusers, getusersbyid } from '../controllers/user.controller.js';
import authorize from '../middlewares/auth.middleware.js';
import owner from '../middlewares/owner.middleware.js';

const usersRouter = Router();


usersRouter.get('/', owner, getusers);

usersRouter.get('/:id', authorize, getusersbyid);

usersRouter.post('/', (req, res) => {
    res.send('Create new user');
});

usersRouter.put('/:id', (req, res) => {
    res.send('Update user by ID');
});

usersRouter.delete('/:id', (req, res) => {
    res.send('Delete user by ID');
});

export default usersRouter;