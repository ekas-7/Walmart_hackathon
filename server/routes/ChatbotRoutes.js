import express from 'express';
import { ChatbotController } from '../controllers/ChatbotController.js';
import { authenticateUser } from '../middlewares/authMiddleware.js';
import multer from 'multer';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Main chat endpoint - processes user messages and returns LLM responses
router.post('/chat', ChatbotController.processMessage);

// Test endpoint for debugging
router.post('/test', ChatbotController.testEndpoint);
router.get('/test', ChatbotController.testEndpoint);

// Voice transcription endpoint (for Whisper API fallback)
router.post('/transcribe', upload.single('audio'), ChatbotController.transcribeAudio);

// Function execution endpoints
router.post('/search', ChatbotController.searchProducts);
router.post('/cart/add', authenticateUser, ChatbotController.addToCart);
router.post('/cart/remove', authenticateUser, ChatbotController.removeFromCart);
router.post('/cart/status', authenticateUser, ChatbotController.getCartStatus);
router.get('/cart/status', authenticateUser, ChatbotController.getCartStatus);
router.post('/health-recommendations', ChatbotController.getHealthRecommendations);
router.post('/checkout', authenticateUser, ChatbotController.processCheckout);

// Demo endpoints (for development/testing)
router.get('/demo/products', ChatbotController.getDemoProducts);
router.post('/demo/cart', ChatbotController.simulateCartAction);

export default router;
