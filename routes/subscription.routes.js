import { Router } from 'express';
import authorize from '../middlewares/auth.middleware.js';
import { createSubscription, getuserSubsscription } from '../controllers/subscription.controller.js';
const subscriptionRouter = Router();

subscriptionRouter.get('/', authorize, (req, res) => {
    res.send('Get all subscriptions');
});

subscriptionRouter.get('/user/:id', authorize, getuserSubsscription);

subscriptionRouter.get('/:id', (req, res) => {
    res.send('Get subscription by ID');
});

subscriptionRouter.post('/', authorize, createSubscription);

subscriptionRouter.put('/:id', (req, res) => {
    res.send('Update subscription by ID');
});

subscriptionRouter.delete('/:id', (req, res) => {
    res.send('Delete subscription by ID');
});

subscriptionRouter.get('/:id/cancel', (req, res) => {
    res.send('Cancel subscription by ID');
});

subscriptionRouter.put('/:id/upcoming-renew', (req, res) => {
    res.send('Renew subscription by ID');
});

export default subscriptionRouter;