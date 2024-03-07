import { Role, Notification, Prisma } from "@prisma/client";
import { getUserPermissions } from "./queries";

export type NotificationWithUser =
  | ({
      User: {
        id: string;
        name: string;
        avatarUrl: string;
        email: string;
        createdAt: Date;
        updatedAt: Date;
        role: Role;
        agencyId: string | null;
      };
    } & Notification)[]
  | undefined;

export type UserPermissionsAndSubAccounts = Prisma.PromiseReturnType<
  typeof getUserPermissions
>;
