import React from "react";

import { Funnel, SubAccount } from "@prisma/client";
import { db } from "@/lib/db";
import { getConnectAccountProducts } from "@/lib/stripe/stripe-actions";

import FunnelForm from "@/components/forms/funnel-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import FunnelProductsTable from "./funnel-products-table";
import { toast } from "@/components/ui/use-toast";
import Link from "next/link";
import { getStripeOAuthLink } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { RocketIcon } from "lucide-react";

interface FunnelSettingsProps {
  subaccountId: string;
  defaultData: Funnel;
}

const FunnelSettings: React.FC<FunnelSettingsProps> = async ({
  subaccountId,
  defaultData,
}) => {
  //TODO: go connect your stripe to sell products

  const subaccountDetails = await db.subAccount.findUnique({
    where: {
      id: subaccountId,
    },
  });

  if (!subaccountDetails) return;
  if (!subaccountDetails.connectAccountId) {
    const stripeOAuthLink = getStripeOAuthLink(
      "subaccount",
      `launchpad___${subaccountDetails.id}`
    );
    return (
      <>
        <Alert className="max-w-[320px] mx-auto bg-primary/10 dark:bg-secondary my-10">
          <AlertTitle>
            You {"haven't"} connected your stripe account yet!
          </AlertTitle>
          <AlertDescription className="flex flex-col items-center ">
            Connect your stripe account to import and sell products on draggle.
            <Link
              className="bg-emerald-600 py-2 px-4 rounded-md flex items-center gap-2 text-white grow w-[100%] justify-center mt-4"
              href={stripeOAuthLink}
            >
              Connect Stripe Now <RocketIcon className="h-4 w-4" />
            </Link>
          </AlertDescription>
        </Alert>
      </>
    );
  }
  //   get stripe product into draggle from stripe dashboard
  const products = await getConnectAccountProducts(
    subaccountDetails.connectAccountId
  );

  return (
    <div className="flex gap-4 flex-col xl:!flex-row">
      <Card className="flex-1 flex-shrink">
        <CardHeader>
          <CardTitle>Funnel Products</CardTitle>
          <CardDescription>
            Select the products and services you wish to sell on this funnel.
            You can sell one time and recurring products too.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <>
            {subaccountDetails.connectAccountId ? (
              <FunnelProductsTable
                defaultData={defaultData}
                products={products}
              />
            ) : (
              "Connect your stripe account to sell products."
            )}
          </>
        </CardContent>
      </Card>

      <FunnelForm subAccountId={subaccountId} defaultData={defaultData} />
    </div>
  );
};

export default FunnelSettings;
