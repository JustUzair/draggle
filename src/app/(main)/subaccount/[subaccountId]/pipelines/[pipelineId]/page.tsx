import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { db } from "@/lib/db";
import {
  getPipelineDetails,
  getLanesWithTicketAndTags,
  updateLanesOrder,
  updateTicketsOrder,
} from "@/lib/queries";
import { LaneDetail } from "@/lib/types";
import { redirect } from "next/navigation";
import React from "react";
import PipelineInfoBar from "../_components/pipeline-infobar";
import PipelineView from "../_components/pipeline-view";
import PipelineSettings from "../_components/pipeline-settings";

type Props = {
  params: { subaccountId: string; pipelineId: string };
};

const PipelineIdPage = async ({ params }: Props) => {
  const pipelineDetails = await getPipelineDetails(params.pipelineId);
  if (!pipelineDetails)
    return redirect(`/subaccount/${params.subaccountId}/pipelines`);

  const pipelines = await db.pipeline.findMany({
    where: { subAccountId: params.subaccountId },
  });

  const lanes = (await getLanesWithTicketAndTags(
    params.pipelineId
  )) as LaneDetail[];

  return (
    <Tabs defaultValue="view" className="w-full">
      <TabsList className="bg-transparent lg:border-b-2 md:border-b-2 border-b-0 h-16 w-full lg:justify-between md:justify-between justify-start lg:items-center md:items-center items-start lg:mb-4 md:mb-4 mb-10 lg:flex-row md:flex-row flex-col">
        <PipelineInfoBar
          pipelineId={params.pipelineId}
          subAccountId={params.subaccountId}
          pipelines={pipelines}
        />

        <div className="lg:my-0 md:my-0 my-10">
          <TabsTrigger
            value="view"
            className="!bg-transparent aria-selected:!bg-primary aria-selected:!text-gray-100 dark:aria-selected:!bg-secondary text-md w-40"
          >
            Pipeline View
          </TabsTrigger>
          <TabsTrigger
            value="settings"
            className="!bg-transparent aria-selected:!bg-primary aria-selected:!text-gray-100 dark:aria-selected:!bg-secondary text-md w-40"
          >
            Pipeline Settings
          </TabsTrigger>
        </div>
      </TabsList>
      <TabsContent value="view" className="lg:my-0 md:my-0 my-10">
        <PipelineView
          lanes={lanes}
          pipelineDetails={pipelineDetails}
          pipelineId={params.pipelineId}
          subaccountId={params.subaccountId}
          updateLanesOrder={updateLanesOrder}
          updateTicketsOrder={updateTicketsOrder}
        />
      </TabsContent>
      <TabsContent value="settings" className="lg:my-0 md:my-0 my-10">
        <PipelineSettings
          pipelineId={params.pipelineId}
          pipelines={pipelines}
          subaccountId={params.subaccountId}
        />
      </TabsContent>
    </Tabs>
  );
};

export default PipelineIdPage;
