"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "./ui/card";
import InsertForm from "./insert-form";

const InsertTrans = () => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<"income" | "expense" | null>(null);

  const handleOpen = (t: "income" | "expense") => {
    setType(t);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setType(null);
  };

  return (
    <>
      <Card className="card flex flex-col justify-center items-center col-span-3 md:col-span-2">
        <CardContent className="flex py-2 px-4 space-x-3">
          <Button className="flex-1 h-8 blue-btn" onClick={() => handleOpen("income")}>
            + &nbsp;Income
          </Button>
          <Button className="flex-1 h-8 red-btn" onClick={() => handleOpen("expense")}>
            + &nbsp;Expense
          </Button>
        </CardContent>
      </Card>

      {open && (
        <InsertForm type={type} close={handleClose} />
      )}
    </>
  );
};

export default InsertTrans;

