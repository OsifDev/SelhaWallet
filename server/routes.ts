import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWalletSchema, insertTokenSchema, insertTransactionSchema, insertWalletBalanceSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint for deployment monitoring
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "healthy", 
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || "development"
    });
  });

  // Wallet routes
  app.get("/api/wallets", async (req, res) => {
    try {
      const wallets = await storage.getActiveWallets();
      res.json(wallets);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch wallets" });
    }
  });

  app.post("/api/wallets", async (req, res) => {
    try {
      const walletData = insertWalletSchema.parse(req.body);
      const wallet = await storage.createWallet(walletData);
      res.json(wallet);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid wallet data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create wallet" });
      }
    }
  });

  app.get("/api/wallets/:id", async (req, res) => {
    try {
      const wallet = await storage.getWallet(req.params.id);
      if (!wallet) {
        return res.status(404).json({ message: "Wallet not found" });
      }
      res.json(wallet);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch wallet" });
    }
  });

  // Token routes
  app.get("/api/tokens", async (req, res) => {
    try {
      const tokens = await storage.getActiveTokens();
      res.json(tokens);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tokens" });
    }
  });

  app.post("/api/tokens", async (req, res) => {
    try {
      const tokenData = insertTokenSchema.parse(req.body);
      const token = await storage.createToken(tokenData);
      res.json(token);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid token data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create token" });
      }
    }
  });

  // Transaction routes
  app.get("/api/wallets/:walletId/transactions", async (req, res) => {
    try {
      const transactions = await storage.getTransactionsByWallet(req.params.walletId);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  app.post("/api/transactions", async (req, res) => {
    try {
      const transactionData = insertTransactionSchema.parse(req.body);
      const transaction = await storage.createTransaction(transactionData);
      res.json(transaction);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid transaction data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create transaction" });
      }
    }
  });

  app.patch("/api/transactions/:id/status", async (req, res) => {
    try {
      const { status, blockNumber } = req.body;
      const transaction = await storage.updateTransactionStatus(req.params.id, status, blockNumber);
      if (!transaction) {
        return res.status(404).json({ message: "Transaction not found" });
      }
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ message: "Failed to update transaction status" });
    }
  });

  // Balance routes
  app.get("/api/wallets/:walletId/balances", async (req, res) => {
    try {
      const balances = await storage.getWalletBalances(req.params.walletId);
      res.json(balances);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch balances" });
    }
  });

  app.post("/api/balances", async (req, res) => {
    try {
      const balanceData = insertWalletBalanceSchema.parse(req.body);
      const balance = await storage.updateWalletBalance(balanceData);
      res.json(balance);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid balance data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update balance" });
      }
    }
  });

  // Personal Area Routes - Users
  app.get('/api/user/profile', async (req, res) => {
    try {
      const walletAddress = req.query.wallet as string;
      if (!walletAddress) {
        return res.status(400).json({ error: 'Wallet address is required' });
      }
      
      let user = await storage.getUserByWallet(walletAddress);
      if (!user) {
        user = await storage.createUser({
          walletAddress,
          displayName: 'משתמש חדש',
          isActive: true,
        });
      }
      res.json(user);
    } catch (error) {
      console.error('Error fetching user profile:', error);
      res.status(500).json({ error: 'Failed to fetch user profile' });
    }
  });

  app.put('/api/user/profile', async (req, res) => {
    try {
      const { walletAddress, ...updateData } = req.body;
      const user = await storage.getUserByWallet(walletAddress);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      const updatedUser = await storage.updateUser(user.id, updateData);
      res.json(updatedUser);
    } catch (error) {
      console.error('Error updating user profile:', error);
      res.status(500).json({ error: 'Failed to update user profile' });
    }
  });

  // Store Routes
  app.get('/api/user/stores', async (req, res) => {
    try {
      const walletAddress = req.query.wallet as string;
      if (!walletAddress) {
        return res.status(400).json({ error: 'Wallet address is required' });
      }
      
      const user = await storage.getUserByWallet(walletAddress);
      if (!user) {
        return res.json([]);
      }
      
      const stores = await storage.getStoresByUser(user.id);
      res.json(stores);
    } catch (error) {
      console.error('Error fetching user stores:', error);
      res.status(500).json({ error: 'Failed to fetch user stores' });
    }
  });

  app.post('/api/stores', async (req, res) => {
    try {
      const { walletAddress, ...storeData } = req.body;
      const user = await storage.getUserByWallet(walletAddress);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      const store = await storage.createStore({
        ...storeData,
        userId: user.id,
      });
      res.json(store);
    } catch (error) {
      console.error('Error creating store:', error);
      res.status(500).json({ error: 'Failed to create store' });
    }
  });

  // Blog Post Routes
  app.get('/api/user/blog-posts', async (req, res) => {
    try {
      const walletAddress = req.query.wallet as string;
      if (!walletAddress) {
        return res.status(400).json({ error: 'Wallet address is required' });
      }
      
      const user = await storage.getUserByWallet(walletAddress);
      if (!user) {
        return res.json([]);
      }
      
      const posts = await storage.getBlogPostsByUser(user.id);
      res.json(posts);
    } catch (error) {
      console.error('Error fetching user blog posts:', error);
      res.status(500).json({ error: 'Failed to fetch user blog posts' });
    }
  });

  app.post('/api/blog-posts', async (req, res) => {
    try {
      const { walletAddress, ...postData } = req.body;
      const user = await storage.getUserByWallet(walletAddress);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      const post = await storage.createBlogPost({
        ...postData,
        userId: user.id,
      });
      res.json(post);
    } catch (error) {
      console.error('Error creating blog post:', error);
      res.status(500).json({ error: 'Failed to create blog post' });
    }
  });

  // Community Post Routes
  app.get('/api/community-posts', async (req, res) => {
    try {
      const posts = await storage.getCommunityPosts();
      res.json(posts);
    } catch (error) {
      console.error('Error fetching community posts:', error);
      res.status(500).json({ error: 'Failed to fetch community posts' });
    }
  });

  app.post('/api/community-posts', async (req, res) => {
    try {
      const { walletAddress, ...postData } = req.body;
      const user = await storage.getUserByWallet(walletAddress);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      const post = await storage.createCommunityPost({
        ...postData,
        userId: user.id,
      });
      res.json(post);
    } catch (error) {
      console.error('Error creating community post:', error);
      res.status(500).json({ error: 'Failed to create community post' });
    }
  });

  // BSC Network utility routes
  app.get("/api/bsc/balance/:address/:tokenContract", async (req, res) => {
    try {
      res.json({ 
        balance: "0",
        address: req.params.address,
        tokenContract: req.params.tokenContract,
        message: "BSC integration pending - use Web3 on frontend"
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch BSC balance" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
