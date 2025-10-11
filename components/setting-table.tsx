"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SettingForm from "./transaction-form";
import DeleteAlert from "./delete-alert";

// Type for settings
type SettingType = "income" | "expense" | "payment";

interface Setting {
  id: number;
  name: string;
  description?: string;
}


// ✅ Hardcoded sample data
const sampleSettings: Setting[] = [
  {
    id: 1,
    name: "Salary",
    description: "Monthly paycheck",
  },
  {
    id: 2,
    name: "Freelance",
    description: "Web design project",
  },
  {
    id: 3,
    name: "Investment",
    description: "Dividends",
  },
];


const SettingTable = ({ type }: { type: SettingType }) => {
  const [Settings, setSettings] = useState<Setting[]>(sampleSettings);


  // Track which Setting is being edited/deleted
  const [editingSetting, setEditingSetting] = useState<Setting | null>(null);
  const [deletingSetting, setDeletingSetting] = useState<Setting | null>(null);

  return (
    <>
      <Card className="card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold opacity-80 capitalize">{type} {type === 'payment' ? 'Methods' : 'Types'}</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm border-collapse overflow-hidden rounded-sm">
            <thead>
              <tr className="border-b border-gray-700 text-left bg-[var(--background)]">
                <th className="p-2 pt-3">Name</th>
                <th className="p-2 pt-3">Description</th>
                <th className="pb-2 pt-3 w-30 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Settings.length > 0 ? (
                <>
                  {Settings.map((row) => (
                    <tr key={row.id} className="border-b border-gray-700 last:border-none">
                      <td className="p-2">{row.name}</td>
                      <td className="p-2">{row.description}</td>
                      <td className="py-1 flex justify-center">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setEditingSetting(row)}
                          className="cursor-pointer"
                        >
                          <Pencil className="h-4 w-4 text-blue-500" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeletingSetting(row)}
                          className="cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </td>
                    </tr>
                  ))}

                </>
              ) : (
                <tr>
                  <td colSpan={6} className="text-center p-4 opacity-70">No Settings found</td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Edit Modal */}
      {editingSetting && (
        <SettingForm
          //type={type}
          //Setting={editingSetting}
          close={() => setEditingSetting(null)}
        />
      )}

      {/* Delete Confirmation */}
      {deletingSetting && (
        <DeleteAlert
          type={'expense'}
          transaction={null}
          close={() => setDeletingSetting(null)}
          onConfirm={() => {
            setSettings(Settings.filter(t => t.id !== deletingSetting.id));
          }}
        />
      )}

    </>
  );
};

export default SettingTable;
