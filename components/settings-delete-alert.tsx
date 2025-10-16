import { deleteSetting } from "@/api/settingsApi";
import { useLoading } from "@/context/loadingContext";
import { useSettings } from "@/context/settingsContext";
import { useScrollLock } from "@/hooks/useScrollLock";
import { toast } from "@/lib/utils";
import Loader from "./loader";

type DeleteAlertProps = {
  settings: {
    _id?: string,
    name: string,
    description?: string;
  };
  close: () => void;
  type: "income" | "expense" | "payment" | null;
};

const SettingsDeleteAlert = ({ settings, close, type }: DeleteAlertProps) => {

  const { isLoading , setIsLoading } = useLoading();
  const { fetchSettings } = useSettings();

    useScrollLock(true);

    const onSubmit = async () => {
      setIsLoading(true);
      try {
        if(settings._id) {
          const res = await deleteSetting(settings._id) as { message?: string };
          toast.success(res.message || 'Deleted successful')
        }
        
        fetchSettings();
        close();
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
      { isLoading && <Loader />}
      <div className="bg-[var(--background)] p-6 rounded-lg shadow-xl w-full max-w-xl">
        <h2 className="text-lg font-semibold mb-6 text-red-600">Confirm Delete</h2>
        <p className="mb-6">
            Are you sure you want to delete the following
            <span className={`text-red-500 font-semibold`}>&nbsp;{type}&nbsp;{type === 'payment' ? 'method' : 'type'}&nbsp;</span>
            ?
        </p>
        <div className="mb-8 space-y-1 text-sm pl-4">
          {settings.name && <p><strong>Name:</strong> {settings.name}</p>}
          {settings.description && <p><strong>Description:</strong> {settings.description}</p>}
        </div>
        <div className="flex justify-end space-x-2">
          <button className="px-4 py-2 blue-btn rounded" onClick={close}>Cancel</button>
          <button
            className="px-4 py-2 red-btn rounded"
            onClick={onSubmit}
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsDeleteAlert;
