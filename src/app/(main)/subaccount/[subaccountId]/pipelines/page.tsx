import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import React from "react";

type Props = {
  params: { subaccountId: string };
};

const PipelinesPage = async ({ params }: Props) => {
  const pipelineExists = await db.pipeline.findFirst({
    where: { subAccountId: params.subaccountId },
  });

  if (pipelineExists)
    return redirect(
      `/subaccount/${params.subaccountId}/pipelines/${pipelineExists.id}`
    );

  try {
    const response = await db.pipeline.create({
      data: {
        name: "Initial Pipeline",
        subAccountId: params.subaccountId,
      },
    });
  } catch (error) {}
  return <div>PipelinesPage</div>;
};

export default PipelinesPage;
