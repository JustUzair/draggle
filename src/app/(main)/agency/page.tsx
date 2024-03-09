import { currentUser } from "@clerk/nextjs";
import React from "react";
import { redirect } from "next/navigation";
import { getUserAuthDetails, verifyAndAcceptInvitation } from "@/lib/queries";
import { Plan } from "@prisma/client";
import AgencyDetails from "@/components/forms/agency-details";

const AgencyPage = async ({
  searchParams,
}: {
  searchParams: {
    plan: Plan;
    state: string;
    code: string;
  };
}) => {
  const agencyId = await verifyAndAcceptInvitation();
  const user = await getUserAuthDetails();
  if (agencyId) {
    if (user?.role === "SUBACCOUNT_GUEST" || user?.role === "SUBACCOUNT_USER") {
      return redirect("subaccount");
    } else if (user?.role === "AGENCY_ADMIN" || user?.role === "AGENCY_OWNER") {
      if (searchParams.plan) {
        return redirect(
          `/agency/${agencyId}/billing?plan=${searchParams.plan}`
        );
      }
      if (searchParams.state) {
        const statePath = searchParams.state.split("___")[0];
        const stateAgencyId = searchParams.state.split("___")[1];
        if (!stateAgencyId) return <div>Not Authorized</div>;
        return redirect(
          `/agency/${stateAgencyId}/${statePath}?code=${searchParams.code}`
        );
        // example of this case :  when new agency is created / registered
      } else return redirect(`/agency/${agencyId}/`);
    } else {
      return <div>Not Authorized</div>;
    }
  }

  const authUser = await currentUser();
  // If no valud agency detected, render a signup form
  return (
    <div className="flex justify-center items-center mt-4">
      <div className="max-w-[850px] border-[1px] p-4 rounded-xl">
        <h1 className="text-4xl">Create An Agency</h1>
        <AgencyDetails
          data={{ companyEmail: authUser?.emailAddresses[0].emailAddress }}
        ></AgencyDetails>
      </div>
    </div>
  );
};
export default AgencyPage;
