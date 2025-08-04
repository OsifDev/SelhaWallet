import { 
  users, 
  stores, 
  products, 
  productCategories,
  blogPosts, 
  communityPosts, 
  comments, 
  likes, 
  follows,
  orders,
  orderItems,
  type User,
  type InsertUser,
  type Store,
  type InsertStore,
  type Product,
  type InsertProduct,
  type ProductCategory,
  type InsertProductCategory,
  type BlogPost,
  type InsertBlogPost,
  type CommunityPost,
  type InsertCommunityPost,
  type Comment,
  type InsertComment,
  type Order,
  type InsertOrder,
  type OrderItem,
  type InsertOrderItem
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, count, sql } from "drizzle-orm";

export interface IStorage {
  // Users
  getUserByWallet(walletAddress: string): Promise<User | undefined>;
  createUser(userData: InsertUser): Promise<User>;
  updateUser(id: string, userData: Partial<InsertUser>): Promise<User>;
  
  // Stores  
  getStoresByUser(userId: string): Promise<Store[]>;
  createStore(storeData: InsertStore): Promise<Store>;
  getStore(storeId: string): Promise<Store | undefined>;
  updateStore(storeId: string, storeData: Partial<InsertStore>): Promise<Store>;
  
  // Products
  getProductsByStore(storeId: string): Promise<Product[]>;
  createProduct(productData: InsertProduct): Promise<Product>;
  getProduct(productId: string): Promise<Product | undefined>;
  updateProduct(productId: string, productData: Partial<InsertProduct>): Promise<Product>;
  getProductCategories(): Promise<ProductCategory[]>;
  
  // Blog Posts
  getBlogPostsByUser(userId: string): Promise<BlogPost[]>;
  createBlogPost(postData: InsertBlogPost): Promise<BlogPost>;
  getBlogPost(postId: string): Promise<BlogPost | undefined>;
  updateBlogPost(postId: string, postData: Partial<InsertBlogPost>): Promise<BlogPost>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  
  // Community Posts
  getCommunityPosts(): Promise<CommunityPost[]>;
  createCommunityPost(postData: InsertCommunityPost): Promise<CommunityPost>;
  getCommunityPost(postId: string): Promise<CommunityPost | undefined>;
  updateCommunityPost(postId: string, postData: Partial<InsertCommunityPost>): Promise<CommunityPost>;
  
  // Comments
  getCommentsByPost(postId: string, type: 'community' | 'blog'): Promise<Comment[]>;
  createComment(commentData: InsertComment): Promise<Comment>;
  
  // Orders  
  getOrdersByUser(userId: string): Promise<Order[]>;
  createOrder(orderData: InsertOrder): Promise<Order>;
  getOrder(orderId: string): Promise<Order | undefined>;
  updateOrderStatus(orderId: string, status: string): Promise<Order>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUserByWallet(walletAddress: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.walletAddress, walletAddress));
    return user;
  }

  async createUser(userData: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(userData).returning();
    return user;
  }

  async updateUser(id: string, userData: Partial<InsertUser>): Promise<User> {
    const [user] = await db.update(users).set(userData).where(eq(users.id, id)).returning();
    return user;
  }

  // Stores
  async getStoresByUser(userId: string): Promise<Store[]> {
    return await db.select().from(stores).where(eq(stores.userId, userId));
  }

  async createStore(storeData: InsertStore): Promise<Store> {
    const [store] = await db.insert(stores).values(storeData).returning();
    return store;
  }

  async getStore(storeId: string): Promise<Store | undefined> {
    const [store] = await db.select().from(stores).where(eq(stores.id, storeId));
    return store;
  }

  async updateStore(storeId: string, storeData: Partial<InsertStore>): Promise<Store> {
    const [store] = await db.update(stores).set(storeData).where(eq(stores.id, storeId)).returning();
    return store;
  }

  // Products
  async getProductsByStore(storeId: string): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.storeId, storeId));
  }

  async createProduct(productData: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(productData).returning();
    return product;
  }

  async getProduct(productId: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, productId));
    return product;
  }

  async updateProduct(productId: string, productData: Partial<InsertProduct>): Promise<Product> {
    const [product] = await db.update(products).set(productData).where(eq(products.id, productId)).returning();
    return product;
  }

  async getProductCategories(): Promise<ProductCategory[]> {
    return await db.select().from(productCategories);
  }

  // Blog Posts
  async getBlogPostsByUser(userId: string): Promise<BlogPost[]> {
    return await db.select().from(blogPosts).where(eq(blogPosts.userId, userId)).orderBy(desc(blogPosts.createdAt));
  }

  async createBlogPost(postData: InsertBlogPost): Promise<BlogPost> {
    const [post] = await db.insert(blogPosts).values(postData).returning();
    return post;
  }

  async getBlogPost(postId: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, postId));
    return post;
  }

  async updateBlogPost(postId: string, postData: Partial<InsertBlogPost>): Promise<BlogPost> {
    const [post] = await db.update(blogPosts).set(postData).where(eq(blogPosts.id, postId)).returning();
    return post;
  }

  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return await db.select()
      .from(blogPosts)
      .where(eq(blogPosts.isPublished, true))
      .orderBy(desc(blogPosts.publishedAt));
  }

  // Community Posts
  async getCommunityPosts(): Promise<CommunityPost[]> {
    return await db.select().from(communityPosts).orderBy(desc(communityPosts.createdAt));
  }

  async createCommunityPost(postData: InsertCommunityPost): Promise<CommunityPost> {
    const [post] = await db.insert(communityPosts).values(postData).returning();
    return post;
  }

  async getCommunityPost(postId: string): Promise<CommunityPost | undefined> {
    const [post] = await db.select().from(communityPosts).where(eq(communityPosts.id, postId));
    return post;
  }

  async updateCommunityPost(postId: string, postData: Partial<InsertCommunityPost>): Promise<CommunityPost> {
    const [post] = await db.update(communityPosts).set(postData).where(eq(communityPosts.id, postId)).returning();
    return post;
  }

  // Comments
  async getCommentsByPost(postId: string, type: 'community' | 'blog'): Promise<Comment[]> {
    if (type === 'community') {
      return await db.select().from(comments).where(eq(comments.postId, postId)).orderBy(desc(comments.createdAt));
    } else {
      return await db.select().from(comments).where(eq(comments.blogPostId, postId)).orderBy(desc(comments.createdAt));
    }
  }

  async createComment(commentData: InsertComment): Promise<Comment> {
    const [comment] = await db.insert(comments).values(commentData).returning();
    return comment;
  }

  // Orders
  async getOrdersByUser(userId: string): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.buyerId, userId)).orderBy(desc(orders.createdAt));
  }

  async createOrder(orderData: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(orderData).returning();
    return order;
  }

  async getOrder(orderId: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, orderId));
    return order;
  }

  async updateOrderStatus(orderId: string, status: string): Promise<Order> {
    const [order] = await db.update(orders).set({ status }).where(eq(orders.id, orderId)).returning();
    return order;
  }
}

export const storage = new DatabaseStorage();