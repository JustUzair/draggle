import React from "react";
import clsx from "clsx";
import { toast } from "../ui/use-toast";

interface TagComponentProps {
  title: string;
  colorName: string;
  selectedColor?: (color: string) => void;
}

const TagComponent: React.FC<TagComponentProps> = ({
  colorName,
  title,
  selectedColor,
}) => {
  return (
    <div
      className={clsx(
        "p-2 rounded-sm flex-shrink-0 text-xs cursor-pointer aria-selected:!border-white",
        {
          "dark:bg-[#57acea]/10 dark:text-[#57acea] bg-[#57acea] text-white font-semibold":
            colorName === "BLUE",
          "dark:bg-[#ffac7e]/10 dark:text-[#ffac7e] bg-[#ffac7e] text-white font-semibold ":
            colorName === "ORANGE",
          "dark:bg-rose-500/10 dark:text-rose-500 bg-rose-500 text-white font-semibold ":
            colorName === "ROSE",
          "dark:bg-emerald-400/10 dark:text-emerald-400 bg-emerald-500 text-white font-semibold ":
            colorName === "GREEN",
          "dark:bg-purple-400/10 dark:text-purple-400 bg-purple-400 text-white font-semibold ":
            colorName === "PURPLE",
          "border-[1px] border-slate-900 dark:border-[#57acea]":
            colorName === "BLUE" && !title,
          "border-[1px] border-slate-900 dark:border-[#ffac7e]":
            colorName === "ORANGE" && !title,
          "border-[1px] border-slate-900 dark:border-rose-500":
            colorName === "ROSE" && !title,
          "border-[1px] border-slate-900 dark:border-emerald-400":
            colorName === "GREEN" && !title,
          "border-[1px] border-slate-900 dark:border-purple-400":
            colorName === "PURPLE" && !title,
        }
      )}
      key={colorName}
      onClick={() => {
        if (selectedColor) selectedColor(colorName);
        toast({
          title: title
            ? `${title} tag selected`
            : `${colorName} color tag selected`,
          // description: `${colorName} tag selected`,
        });
      }}
    >
      {title}
    </div>
  );
};

export default TagComponent;
