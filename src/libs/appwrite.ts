import { Client, Account, Databases, Storage, Permission, Role, ID } from "appwrite";


export const APPWRITE_PROJECT_ID = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!;
export const DATABASE_ID = process.env.NEXT_PUBLIC_DATABASE_ID!;
export const CATEGORY_COLLECTION_ID = process.env.NEXT_PUBLIC_CATEGORY_COLLECTION_ID!;
export const PRODUCT_COLLECTION_ID = process.env.NEXT_PUBLIC_PRODUCT_COLLECTION_ID!;
export const APP_BUCKET_ID = process.env.NEXT_PUBLIC_APP_BUCKET_ID!;
export const ENDPOINT_ID = process.env.NEXT_PUBLIC_APPWRITE_URL!;
export const LOCALHOST_ID = process.env.NEXT_LOCALHOST_ID!;


export const client = new Client()
  .setEndpoint(ENDPOINT_ID)
  .setProject(APPWRITE_PROJECT_ID);


export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);


export { ID, Permission, Role };


