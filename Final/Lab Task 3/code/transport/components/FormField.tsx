type Props = {
    label: string;
    type: string;
    name: string;
    value: string;
    error?: string;
    touched?: boolean;
    onChange: (value: string) => void;
    onBlur: () => void;
    min?: number;
    max?: number;
    step?: number;
}

export default function FormField(props: Props) {

    const inputColor = props.touched
        ? props.error
            ? "border-red-500 focus:ring-red-500"
            : "border-green-500 focus:ring-blue-500"
        : "border-gray-300 focus:ring-blue-500";

     return (
        <div>
            <label
                htmlFor={props.name}
                className="block font-medium mb-1"
            >
                {props.label}
            </label>

            <input 
                id={props.name}
                type={props.type}
                name={props.name}
                value={props.value}
                onChange={(e) => props.onChange(e.target.value)}
                onBlur={props.onBlur}
                min={props.min}
                max={props.max}
                step={props.step}
                aria-invalid={!!(props.touched && props.error)}
                aria-describedby={props.touched && props.error ? props.name + "-error" : undefined}
                className={"w-full border rounded px-3 py-2 outline-none focus:ring-2 " + inputColor}
            />

            {props.touched && props.error && (
                <p id={props.name + "-error"} className="text-red-600 text-sm mt-1">
                    {props.error}
                </p>
            )}
        </div>
    );
}
