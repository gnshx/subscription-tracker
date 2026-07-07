import {Router} from 'express';

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => {
    res.send('Get all subscriptions');
});

subscriptionRouter.get('/:id', (req, res) => {
    res.send('Get subscription by ID');
});

subscriptionRouter.post('/', (req, res) => {
    res.send('Create new subscription');
});

subscriptionRouter.put('/:id', (req, res) => {
    res.send('Update subscription by ID');
}); 

subscriptionRouter.delete('/:id', (req, res) => {
    res.send('Delete subscription by ID');
});

subscriptionRouter.get('/user/:id', (req, res) => {
    res.send('Get subscriptions by user ID');
});

subscriptionRouter.get('/:id/cancel', (req, res) => {
    res.send('Cancel subscription by ID');
});

subscriptionRouter.put('/:id/upcoming-renew', (req, res) => {
    res.send('Renew subscription by ID');
});

export default subscriptionRouter;