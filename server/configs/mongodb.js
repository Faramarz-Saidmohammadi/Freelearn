import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const database = process.env.DATABASE;
    const databasePassword = process.env.DATABASE_PASSWORD;

    if (!database) {
      throw new Error("Missing DATABASE in environment variables.");
    }

    const dbUri = database.includes("<PASSWORD>")
      ? database.replace("<PASSWORD>", databasePassword || "")
      : database;

    mongoose.connection.on("connected", () => {
      console.log("Database connected");
    });

    mongoose.connection.on("error", (err) => {
      console.log(`Database connection error: ${err.message}`);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("Database disconnected");
    });

    await mongoose.connect(dbUri, {
      dbName: "lms",
    });
  } catch (error) {
    console.error("Could not connect to database:", error);
    process.exit(1);
  }
};

export default connectDB;
