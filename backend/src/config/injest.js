import { Inngest } from "inngest";
import db from "./db.js";
import User from "../models/user.model.js";

// ye sab docs me hai injest ke iska kaam hai clerk se data nikal ke mongodb me save karna

export const inngest = new Inngest({ id: "ecommerce-app" });

const syncUser = inngest.createFunction(
  { id: "sync-user" },
  { event: "clerk/user.created" },
  async ({ event }) => {
    await db();

    const { id, email_addresses, first_name, last_name, image_url } =
      event.data;

    const primaryEmail = email_addresses?.[0]?.email_address || "";

    const newUser = {
      clerkId: id,
      email: primaryEmail,
      name: `${first_name || ""} ${last_name || ""}`.trim() || "User",
      imageUrl: image_url,
      addresses: [],
      wishlist: [],
    };

    await User.create(newUser);

    return { status: "success", userId: id };
  }
);

const deleteUser = inngest.createFunction(
  { id: "delete-user" },
  { event: "clerk/user.deleted" },
  async ({ event }) => {
    await db();
    const { id } = event.data;
    await User.deleteOne({ clerkId: id });
  }
);

export const functions = [syncUser, deleteUser];
