"use client";

import { useModal } from "@/providers/modal-provider";
import React from "react";
import { Button } from "@/components/ui/button";
import CustomModal from "@/components/global/custom-modal";
import UploadMediaForm from "@/components/forms/upload-media";
import { Upload } from "lucide-react";

type Props = {
  subaccountId: string;
};

const MediaUploadButton = ({ subaccountId }: Props) => {
  const { data, isOpen, setClose, setOpen } = useModal();
  return (
    <Button
      className="text-white"
      onClick={() => {
        setOpen(
          <CustomModal
            title="Upload Media"
            subheading="Upload your media to the bucket and access it all at one place."
            defaultOpen={false}
          >
            <UploadMediaForm subaccountId={subaccountId} setClose={setClose} />
          </CustomModal>
        );
      }}
    >
      Upload <Upload className="ml-2 w-4 h-4" />
    </Button>
  );
};

export default MediaUploadButton;
