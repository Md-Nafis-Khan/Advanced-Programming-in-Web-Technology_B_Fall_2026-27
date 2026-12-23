import type { FormValues } from "../validate";


type Props = {
    values: FormValues;
    onReset: () => void;
};

export default function PassCard(props: Props) {

    const values = props.values;

    const total = Number(values.months) * 1500;

    return (
        <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg border-t-8 border-green-600">

            <h1 className="text-2xl font-bold text-green-600 mb-4">
                Application Successful!
            </h1>

            <div className="space-y-2">
                <p>Name: {values.name}</p>
                <p>Student ID: {values.id}</p>
                <p>Route: {values.route}</p>
                <p>Pickup Slot: {values.slot}</p>
                <p>Months: {values.months}</p>
            </div>

            <p className="text-xl font-bold mt-4">
                Total fare payable: {total} Tk
            </p>

            <button
                type="button"
                onClick={props.onReset}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded p-2 w-full mt-4"
            >
                Apply again
            </button>

        </div>
    );
}
