"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import TransactionForm from "./transaction-form";

const QuickInsertCard = () => {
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
      <Card className="card flex flex-col justify-center gap-3 col-span-3 md:col-span-2">
        <CardHeader className="m-0 pt-2 pb-3">
          <CardTitle className="text-lg font-semibold opacity-80">Quick Insert</CardTitle>
        </CardHeader>
        <CardContent className="flex space-x-3 pb-5">
          <Button className="flex-1 blue-btn" onClick={() => handleOpen("income")}>
            Income
          </Button>
          <Button className="flex-1 red-btn" onClick={() => handleOpen("expense")}>
            Expense
          </Button>
        </CardContent>
      </Card>

      {open && (
        <TransactionForm type={type} close={handleClose} />
      )}
    </>
  );
};

export default QuickInsertCard;

