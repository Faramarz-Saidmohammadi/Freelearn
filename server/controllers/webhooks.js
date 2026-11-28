import { Webhook } from "svix";
import User from "../models/User.js";

// Clerk webhook: keeps the User collection in sync with Clerk
export const clerkwebhook = async (req, res) => {
  try {
    const secret = process.env.CLERK_WEBHOOK_SECRET;

    if (!secret) {
      return res.status(500).json({
        status: "error",
        message: "Missing CLERK_WEBHOOK_SECRET in environment variables",
      });
    }

    const wh = new Webhook(secret);

    // req.body is Buffer because of express.raw()
    const payload = req.body.toString("utf8");

    // Verify Signature
    wh.verify(payload, {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    });

    // Parse JSON payload
    const { data, type } = JSON.parse(payload);

    // Handle events
    switch (type) {
      case "user.created": {
        const userData = {
          email: data.email_addresses?.[0]?.email_address || "",
          name:
            `${data.first_name || ""} ${data.last_name || ""}`.trim() ||
            "New User",
          imageUrl: data.image_url || "",
        };

        // Upsert: the user may already exist (created by ensureUserExists)
        await User.findByIdAndUpdate(data.id, userData, {
          upsert: true,
          new: true,
        });

        return res.status(200).json({
          status: "success",
          message: "User created ✅",
        });
      }

      case "user.updated": {
        const userData = {
          email: data.email_addresses?.[0]?.email_address || "",
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
          imageUrl: data.image_url || "",
        };

        await User.findByIdAndUpdate(data.id, userData, { new: true });

        return res.status(200).json({
          status: "success",
          message: "User updated ✅",
        });
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);

        return res.status(200).json({
          status: "success",
          message: "User deleted ✅",
        });
      }

      default: {
        return res.status(200).json({
          status: "ignored",
          message: `Unhandled event type: ${type}`,
        });
      }
    }
  } catch (error) {
    console.error("Clerk webhook error:", error.message);

    return res.status(400).json({
      status: "error",
      message: error.message,
    });
  }
};
