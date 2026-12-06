import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.AUTH_DB_URI_LOCAL as string);
const db = client.db("docTracker");

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    // database: mongodbAdapter(db, {
    //     client,
    // }),
    database: mongodbAdapter(db), 
});