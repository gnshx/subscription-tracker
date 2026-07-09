import { Router } from 'express';
import authorize from '../middlewares/auth.middleware.js';
import owner from '../middlewares/owner.middleware.js';
import { createSubscription, getallSubsscriptions, getuserSubsscription, updateSubscription, deleteSubscription, cancelSubscription, upcomingRenew } from '../controllers/subscription.controller.js';
const subscriptionRouter = Router();

subscriptionRouter.get('/', owner, getallSubsscriptions);

subscriptionRouter.get('/user/:id', authorize, getuserSubsscription);

subscriptionRouter.post('/', authorize, createSubscription);

subscriptionRouter.put('/:id', authorize, updateSubscription);

subscriptionRouter.delete('/:id', authorize, deleteSubscription);

subscriptionRouter.get('/:id/cancel', authorize, cancelSubscription);

subscriptionRouter.put('/:id/upcoming-renew', authorize, upcomingRenew);

export default subscriptionRouter;