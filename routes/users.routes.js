import {Router} from 'express';

const usersRouter = Router();

usersRouter.get('/', (req, res) => {
    res.send('Get all users');
});

usersRouter.get('/:id', (req, res) => {
    res.send('Get user by ID');
});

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