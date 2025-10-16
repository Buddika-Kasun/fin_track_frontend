
import { Button } from "@radix-ui/themes";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useScrollLock } from "@/hooks/useScrollLock";
import { createSetting, updateSetting } from "@/api/settingsApi";
import { CreateSettingDTO, UpdateSettingDTO } from "@/types/settings.type";
import { useLoading } from "@/context/loadingContext";
import { toast } from "@/lib/utils";
import Loader from "./loader";
import { useSettings } from "@/context/settingsContext";

// --- Validation schema ---
const insertSchema = z.object({
  description: z.string().optional(),
  name: z.string().nonempty("Name is required"),
});

type InsertData = z.infer<typeof insertSchema>;

type Settings = InsertData & {
  _id?: string;
};

type InsertFormProps = {
  type: "income" | "expense" | "payment" | null;
  close: () => void;
  formSettings?: Settings | null; // 👈 for editing
};

const SettingsForm = ({ type, close, formSettings }: InsertFormProps) => {

  const { isLoading, setIsLoading } = useLoading();
  const { fetchSettings } = useSettings();
 
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<InsertData>({
    resolver: zodResolver(insertSchema),
    defaultValues: formSettings
      ? { ...formSettings } // 👈 pre-fill when editing
      : {
          name: "",
          description: "",
        },
  });

  // Lock scroll when popup is open
  useScrollLock(true);

  const handleClose = () => {
    close();
    reset();
  };

  const onSubmit = async (insertData: InsertData) => {
    setIsLoading(true);
    try {
      if(formSettings?._id) {
        const data: UpdateSettingDTO = {
          _id: formSettings?._id,
          name: insertData.name,
          description: insertData.description
        }
        const res = await updateSetting(data) as { message?: string };
        toast.success(res.message || 'Updated successful')
      }
      else {
        const data: CreateSettingDTO = {
          type: type,
          name: insertData.name,
          description: insertData.description
        }
        const res = await createSetting(data) as { message?: string };
        toast.success(res.message || 'Created successful')
      }
      fetchSettings();
      handleClose();
    } catch (error: unknown) {
      if (error && typeof error === "object" && "response" in error && error.response && typeof error.response === "object" && "data" in error.response && error.response.data && typeof error.response.data === "object" && "message" in error.response.data) {
        // @ts-expect-error:error type is unknown, but we checked the structure
        toast.error(error.response.data.message || "Something went wrong.");
      } else {
        toast.error("Something went wrong.");
      }
      throw error
    }
    finally{
      setIsLoading(false)
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      {isLoading && <Loader />}
      <div className="bg-[var(--background)] rounded-lg shadow-xl p-6 pb-2 w-full max-w-lg relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black dark:hover:text-white cursor-pointer"
        >
          ✕
        </button>

        <h2 className="text-lg font-semibold mb-8">
          {type === 'income' && (formSettings?._id ? 'Edit Income Type' : 'Add Income Type')}
          {type === 'expense' && (formSettings?._id ? 'Edit Expense Type' : 'Add Expense Type')}
          {type === 'payment' && (formSettings?._id ? 'Edit Payment Method' : 'Add Payment Method')}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="form-label">Name</Label>
            <Input id="name" placeholder="Enter name" {...register("name")} />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="form-label">Description</Label>
            <Input id="description" aria-rowcount={2} placeholder="Optional" {...register("description")} />
          </div>

          <Button
            type="submit"
            className={`mb-4 mt-8 w-full rounded-md p-2 blue-btn`}
          >
            {formSettings?._id ? "Update" : "Save"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default SettingsForm;
