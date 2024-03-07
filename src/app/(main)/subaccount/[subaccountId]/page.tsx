import React from "react";

type Props = {
  params: { subaccountId: string };
};

const SubAccountByIdPage = ({ params }: Props) => {
  return <div>{params.subaccountId}</div>;
};

export default SubAccountByIdPage;
