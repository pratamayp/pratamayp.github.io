"use client";

import React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

const Page = () => {
  const handleTest = () => {
    toast("Event has been created", {
      description: "Sunday, December 03, 2023 at 9:00 AM",
      action: {
        label: "Undo",
        // eslint-disable-next-line no-console
        onClick: () => console.log("Undo"),
      },
    });
  };
  return (
    <section className="flex h-screen w-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-medium">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas quae
        voluptatibus nisi? Quaerat nisi impedit eligendi commodi, repudiandae
        enim dolor eos provident quae itaque beatae totam quisquam saepe vel
        quam.
      </h1>
      <Button onClick={handleTest}>Test</Button>
    </section>
  );
};

export default Page;
