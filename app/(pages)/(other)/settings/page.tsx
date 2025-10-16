"use client"

import SettingTable from "@/components/setting-table";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

type SettingType = "income" | "expense" | "payment";
const types = ['income', 'expense', 'payment'] as const;

const SettingsPage = () => {

    const searchParams = useSearchParams();
    const typeUrl = searchParams.get("type") as SettingType | null;

    const [type, setType] = useState<SettingType>(typeUrl ?? 'income');

    return (
        <div className="min-h-screen">

            <div className="mx-auto px-10 sm:px-6 lg:px-20 py-8">

                {/* Header */}
                <div className="mb-8 pt-2">
                    <h1 className="text-2xl font-bold">Settings</h1>
                    <p className="text-xs p-1 opacity-60">Manage your categories and payment methods.</p>
                </div>
                {/* Body */}
                <div>
                    {/* Buttons */}
                    <div className="flex gap-6 mb-6">
                        {
                            types.map((t, i) => (
                               <Button
                                    key={i}
                                    variant={'ghost'}
                                    disabled={type === t}
                                    onClick={() => setType(t)} 
                                    className={`border-b-2 border-transparent h-8 w-fit p-1 rounded-none text-xs cursor-pointer transition-all duration-200 disabled:opacity-100 ${type === t ? 'border-blue-500 text-blue-500' : ''}`}
                                >
                                    {t === 'income' && 'Income Type'}
                                    {t === 'expense' && 'Expense Type'}
                                    {t === 'payment' && 'Payment Method'}
                                </Button> 
                            ))
                        }
                    </div>

                    {/* Content */}
                    <div>
                        <SettingTable type={type} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SettingsPage;