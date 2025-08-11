# MongoDB Atlas Setup (Free Cloud Database)

## Quick Setup - 5 Minutes

### 1. Create MongoDB Atlas Account
1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Click "Try Free" and create an account
3. Choose "Free" tier (M0 - Shared Clusters)

### 2. Create Database Cluster
1. Click "Build a Database"
2. Choose "FREE" tier
3. Select a cloud provider (AWS, Google Cloud, or Azure)
4. Choose a region close to you
5. Click "Create"

### 3. Set Up Database Access
1. In the left sidebar, click "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create a username and password (save these!)
5. Set privileges to "Read and write to any database"
6. Click "Add User"

### 4. Set Up Network Access
1. In the left sidebar, click "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### 5. Get Connection String
1. Go back to "Database" in the sidebar
2. Click "Connect"
3. Choose "Connect your application"
4. Copy the connection string

### 6. Update Your Config
Replace the connection string in `config.env`:

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/todo-app?retryWrites=true&w=majority
```

**Important**: Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with the credentials you created in step 3.

### 7. Test Connection
Run the seed script to test:
```bash
npm run seed
```

If successful, you'll see:
```
✅ Connected to MongoDB
🗑️  Cleared existing todos
✅ Successfully inserted 30 default todos
🎉 Database seeding completed successfully!
```

### 8. Start the App
```bash
npm start
```

Visit `http://localhost:3000` in your browser!

## Alternative: Use MongoDB Local

If you prefer to install MongoDB locally:

1. Download from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Install and start the service
3. Keep the current config: `mongodb://localhost:27017/todo-app`

## Need Help?

- MongoDB Atlas Documentation: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)
- Free tier includes: 512MB storage, shared RAM, perfect for development 