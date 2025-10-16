"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "./ui/card";
import TransactionForm from "./transaction-form";

const InsertTrans = () => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<"income" | "expense" >('income');

  const handleOpen = (t: "income" | "expense") => {
    setType(t);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setType('income');
  };

  return (
    <>
      <Card className="card flex flex-col justify-center items-center col-span-3 md:col-span-2">
        <CardContent className="flex p-2 space-x-3">
          <Button className="flex-1 h-8 blue-btn" onClick={() => handleOpen("income")}>
            + &nbsp;Income
          </Button>
          <Button className="flex-1 h-8 red-btn" onClick={() => handleOpen("expense")}>
            + &nbsp;Expense
          </Button>
        </CardContent>
      </Card>

      {open && (
        <TransactionForm type={type} close={handleClose} />
      )}
    </>
  );
};

export default InsertTrans;

