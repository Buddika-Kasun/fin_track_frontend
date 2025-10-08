import { useScrollLock } from "@/hooks/useScrollLock";

type DeleteAlertProps = {
  transaction: {
    date: string;
    time: string;
    category: string;
    description?: string;
    amount: number;
    paymentMethod: string;
  };
  onConfirm: () => void;
  close: () => void;
  type: "income" | "expense" | null;
};

const DeleteAlert = ({ transaction, onConfirm, close, type }: DeleteAlertProps) => {

    useScrollLock(true);

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[var(--background)] p-6 rounded-lg shadow-xl w-full max-w-lg">
        <h2 className="text-lg font-semibold mb-6 text-red-600">Confirm Delete</h2>
        <p className="mb-6">
            Are you sure you want to delete the following
            <span className={`${type === "income" ? "text-green-500" : "text-red-500"} font-semibold`}>&nbsp;{type}&nbsp;</span>
            ?
        </p>
        <div className="mb-8 space-y-1 text-sm pl-4">
          <p><strong>Date:</strong> {transaction.date}</p>
          <p><strong>Time:</strong> {transaction.time}</p>
          <p><strong>Category:</strong> {transaction.category}</p>
          {transaction.description && <p><strong>Description:</strong> {transaction.description}</p>}
          <p><strong>Payment Method:</strong> {transaction.paymentMethod}</p>
          <p><strong>Amount:</strong> LKR {transaction.amount.toLocaleString()}</p>
        </div>
        <div className="flex justify-end space-x-2">
          <button className="px-4 py-2 blue-btn rounded" onClick={close}>Cancel</button>
          <button
            className="px-4 py-2 red-btn rounded"
            onClick={() => {
              onConfirm();
              close();
            }}
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteAlert;
