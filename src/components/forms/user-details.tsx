import { UserPermissionsAndSubAccounts } from "@/lib/types";
import { User } from "@prisma/client";
import { SubAccount } from "@prisma/client";
import React, { useState } from "react";

type UserDetailsPageProps = {
  id: string;
  type: "agency" | "subaccount";
  userData?: Partial<User>;
  subAccounts?: SubAccount[];
};

const UserDetailsPage = ({
  id,
  type,
  userData,
  subAccounts,
}: UserDetailsPageProps) => {
  const [subAccountPermissions, setSubAccountPermissions] =
    useState<UserPermissionsAndSubAccounts | null>(null);

  return <div>UserDetailsPage</div>;
};

export default UserDetailsPage;
