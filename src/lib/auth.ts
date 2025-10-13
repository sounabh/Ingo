import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { db } from "~/server/db";
import { polar, checkout, portal, usage, webhooks } from "@polar-sh/better-auth";
import { Polar } from "@polar-sh/sdk";

// Validate required environment variables
const requiredEnvVars = [
  "POLAR_ACCESS_TOKEN",
  "POLAR_WEBHOOK_SECRET",
  "BETTER_AUTH_SECRET",
  "BETTER_AUTH_URL",
  "DATABASE_URL",
];

const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingEnvVars.join(", ")}\n` +
      `Please check your .env.local file.`
  );
}



const polarClient = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN!,
  server: "sandbox", // Use 'production' for live
});

// Main auth configuration
export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },

  database: prismaAdapter(db, {
    provider: "postgresql", // or "mysql"
  }),

  plugins: [
    polar({
      client: polarClient,
      createCustomerOnSignUp: true,
      use: [
        checkout({
          products: [
            {
              productId: "11fc4f4d-7752-453f-b8e5-1325b939bd42",
              slug: "small",
            },
            {
              productId: "6b90dd33-9725-4ed7-b859-b5b66487c910",
              slug: "medium",
            },
          ],
          successUrl: "/dashboard",
          authenticatedUsersOnly: true,
        }),

        portal(),

        usage(),

        webhooks({
          secret: process.env.POLAR_WEBHOOK_SECRET!,

          // Triggered when an order is paid
          onOrderPaid: async (order) => {
            const externalCustomerId = order.data.customer.externalId;

            if (!externalCustomerId) {
              console.error("No external customer ID found for order:", order);
              throw new Error("External customer ID missing");
            }

            const productId = order.data.productId;
            let creditsToAdd = 0;

            switch (productId) {
              case "11fc4f4d-7752-453f-b8e5-1325b939bd42":
                creditsToAdd = 50;
                break;

              case "6b90dd33-9725-4ed7-b859-b5b66487c910":
                creditsToAdd = 130;
                break;

              default:
                creditsToAdd = 0;
            }

            await db.user.update({
              where: { id: externalCustomerId },
              data: {
                credits: {
                  increment: creditsToAdd,
                },
              },
            });
          },

          // Catch-all handler for all webhook events
          onPayload: async (payload) => {
            console.log("Received Polar webhook:", payload.type);
          },
        }),
      ],
    }),
  ],
});