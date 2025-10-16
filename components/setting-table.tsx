"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SettingsForm from "./setting-form";
import SettingsDeleteAlert from "./settings-delete-alert";
import { useSettings } from "@/context/settingsContext";
import { GroupedSettings, Setting, SettingType } from "@/types/settings.type";
import { useSearchParams } from "next/navigation";

const SettingTable = ({ type }: { type: keyof GroupedSettings }) => {
  
  const searchParams = useSearchParams();
  const open = searchParams.get("open");
  const typeParam = searchParams.get("type") as SettingType | null;

  // Create initial value based on URL
  const initialSetting = open
    ? { name: "", description: "", type: typeParam ?? "income" }
    : null;

  const { settings } = useSettings();

  const [settingsData, setSettingsData] = useState<Setting[]>([]);

  useEffect(() => {
    setSettingsData(settings[type]);
  }, [type, settings]);

  // Track which Setting is being edited/deleted
  const [editingSetting, setEditingSetting] = useState<Setting | null>(initialSetting);
  const [deletingSetting, setDeletingSetting] = useState<Setting | null>(null);

  return (
    <>
      <Card className="card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold opacity-80 capitalize">
            {type} {type === "payment" ? "Methods" : "Types"}
          </CardTitle>
          <Button
            className="blue-btn max-h-fit w-30"
            onClick={() =>
              setEditingSetting({ name: "", description: "", type: type })
            }
          >
            + Add {type === "payment" ? "Method" : "Type"}
          </Button>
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
              {settingsData.length > 0 ? (
                settingsData.map((row) => (
                  <tr key={row._id} className="border-b border-gray-700 last:border-none">
                    <td className="p-2">{row.name}</td>
                    <td className="p-2">{row.description}</td>
                    <td className="py-1 flex justify-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="cursor-pointer"
                        onClick={() => setEditingSetting(row)}
                      >
                        <Pencil className="h-4 w-4 text-blue-500" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="cursor-pointer"
                        onClick={() => setDeletingSetting(row)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center p-4 opacity-70">
                    No data found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {editingSetting && (
        <SettingsForm
          type={type}
          formSettings={editingSetting}
          close={() => setEditingSetting(null)}
        />
      )}

      {deletingSetting && (
        <SettingsDeleteAlert
          type={type}
          settings={deletingSetting}
          close={() => setDeletingSetting(null)}
        />
      )}
    </>
  );
};

export default SettingTable;
