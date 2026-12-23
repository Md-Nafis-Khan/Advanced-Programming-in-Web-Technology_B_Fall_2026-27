"use client";

const TRANSIT_KEY = "AWT-26";

import { useState, type FormEvent } from "react";
import { validate, type FormValues, type FormFaults } from "./validate";

import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";

const initialValues: FormValues = {
    name: "",
    id: "",
    email: "",
    mobile: "",
    route: "",
    slot: "",
    months: "",
    password: "",
    confirmPassword: "",
    terms: false
};

export default function TransportPage() {

    const [values, setValues] = useState<FormValues>(initialValues);

    const [formFaults, setFormFaults] =
        useState<FormFaults>(validate(initialValues));

    const [touched, setTouched] =
        useState<Partial<Record<keyof FormValues, boolean>>>({});

    const [success, setSuccess] = useState(false);


    // Handle input changes
    function handleChange<K extends keyof FormValues>(
        name: K,
        value: FormValues[K]
    ) {
        const newValues = {
            ...values,
            [name]: value
        };

        setValues(newValues);
        setFormFaults(validate(newValues));
    }


    // Handle leaving a field
    function handleBlur(name: keyof FormValues) {
        setTouched((previous) => ({ ...previous, [name]: true }));
    }


    // Count all invalid fields
    const errorCount = Object.keys(formFaults).length;
    const hasTouched = Object.keys(touched).length > 0;


    // Handle form submission
    function handleSubmit(e: FormEvent<HTMLFormElement>) {

        e.preventDefault();

        setTouched({
            name: true,
            id: true,
            email: true,
            mobile: true,
            route: true,
            slot: true,
            months: true,
            password: true,
            confirmPassword: true,
            terms: true
        });

        const result = validate(values);

        setFormFaults(result);

        if (Object.keys(result).length === 0) {
            setSuccess(true);
        }
    }


    // Reset the form
    function handleReset() {
        setValues(initialValues);
        setFormFaults(validate(initialValues));
        setTouched({});
        setSuccess(false);
    }


    // Common props for input fields
    function fieldProps(name: Exclude<keyof FormValues, "terms">) {
        return {
            name: name,
            value: values[name],
            error: formFaults[name],
            touched: touched[name],
            onChange: (value: string) => handleChange(name, value),
            onBlur: () => handleBlur(name)
        };
    }


    // Select, radio and checkbox styling
    function fieldColor(name: keyof FormValues) {

        if (!touched[name]) {
            return "border-gray-300 focus:ring-blue-500 focus-within:ring-blue-500";
        }

        if (formFaults[name]) {
            return "border-red-500 focus:ring-red-500 focus-within:ring-red-500";
        }

        return "border-green-500 focus:ring-blue-500 focus-within:ring-blue-500";
    }


    return (
        <main
            data-transit={TRANSIT_KEY}
            className="min-h-screen bg-gray-100 text-gray-900 flex items-center justify-center p-4"
        >

            {success ? (

                <PassCard
                    values={values}
                    onReset={handleReset}
                />

            ) : (

                <form
                    noValidate
                    onSubmit={handleSubmit}
                    className="bg-white w-full max-w-3xl rounded-xl shadow-lg p-6"
                >

                    <h1 className="text-2xl font-bold text-center text-blue-700 mb-2">
                        AIUB Transport Pass
                    </h1>

                    <p className="text-center text-gray-500 mb-6">
                        Monthly Bus Pass Application
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                        {/* Full Name */}
                        <FormField
                            label="Full Name"
                            type="text"
                            {...fieldProps("name")}
                        />

                        {/* Student ID */}
                        <FormField
                            label="Student ID"
                            type="text"
                            {...fieldProps("id")}
                        />

                        {/* Email */}
                        <FormField
                            label="AIUB Email"
                            type="email"
                            {...fieldProps("email")}
                        />

                        {/* Mobile */}
                        <FormField
                            label="Mobile"
                            type="tel"
                            {...fieldProps("mobile")}
                        />

                        {/* Route */}
                        <div>
                            <label
                                htmlFor="route"
                                className="block font-medium mb-1"
                            >
                                Route
                            </label>

                            <select
                                id="route"
                                name="route"
                                aria-invalid={!!(touched.route && formFaults.route)}
                                aria-describedby={touched.route && formFaults.route ? "route-error" : undefined}
                                value={values.route}
                                onChange={(e) =>
                                    handleChange("route", e.target.value)
                                }
                                onBlur={() => handleBlur("route")}
                                className={
                                    "w-full border rounded p-2 outline-none focus:ring-2 "
                                    + fieldColor("route")
                                }
                            >
                                <option value="">Select a route</option>
                                <option>Uttara</option>
                                <option>Mirpur</option>
                                <option>Dhanmondi</option>
                                <option>Banasree</option>
                                <option>Mohammadpur</option>
                            </select>

                            {touched.route && formFaults.route && (
                                <p id="route-error" className="text-red-600 text-sm mt-1">
                                    {formFaults.route}
                                </p>
                            )}
                        </div>


                        {/* Months */}
                        <FormField
                            label="Months"
                            type="number"
                            min={1}
                            max={6}
                            step={1}
                            {...fieldProps("months")}
                        />


                        {/* Pickup Slot */}
                        <fieldset
                            className="lg:col-span-2 min-w-0"
                            aria-invalid={!!(touched.slot && formFaults.slot)}
                            aria-describedby={touched.slot && formFaults.slot ? "slot-error" : undefined}
                            onBlur={(e) => {
                                if (!e.currentTarget.contains(e.relatedTarget)) {
                                    handleBlur("slot");
                                }
                            }}
                        >

                            <legend className="font-medium mb-1">
                                Pickup Slot
                            </legend>

                            <div className={
                                 "border rounded p-3 flex flex-wrap gap-4 focus-within:ring-2 "
                                + fieldColor("slot")
                            }>

                                {["7:00 AM", "8:30 AM", "10:00 AM"].map(
                                    (slot) => (

                                        <label
                                            key={slot}
                                            className="flex items-center gap-2"
                                        >
                                            <input
                                                type="radio"
                                                name="slot"
                                                value={slot}
                                                checked={values.slot === slot}
                                                onChange={(e) =>
                                                    handleChange("slot", e.target.value)
                                                }
                                                className="accent-blue-600"
                                            />

                                            {slot}
                                        </label>
                                    )
                                )}

                            </div>

                            {touched.slot && formFaults.slot && (
                                <p id="slot-error" className="text-red-600 text-sm mt-1">
                                    {formFaults.slot}
                                </p>
                            )}

                        </fieldset>


                        {/* Password */}
                        <div>
                            <FormField
                                label="Password"
                                type="password"
                                {...fieldProps("password")}
                            />

                            <StrengthMeter
                                password={values.password}
                            />
                        </div>


                        {/* Confirm Password */}
                        <FormField
                            label="Confirm Password"
                            type="password"
                            {...fieldProps("confirmPassword")}
                        />


                        {/* Terms */}
                        <div className="lg:col-span-2">

                            <label className={
                                 "flex items-center gap-2 border rounded p-2 focus-within:ring-2 "
                                + fieldColor("terms")
                            }>

                                <input
                                    type="checkbox"
                                    name="terms"
                                    aria-invalid={!!(touched.terms && formFaults.terms)}
                                    aria-describedby={touched.terms && formFaults.terms ? "terms-error" : undefined}
                                    checked={values.terms}
                                    onChange={(e) =>
                                        handleChange("terms", e.target.checked)
                                    }
                                    onBlur={() => handleBlur("terms")}
                                    className="accent-blue-600"
                                />

                                I accept the transport rules

                            </label>

                            {touched.terms && formFaults.terms && (
                                <p id="terms-error" className="text-red-600 text-sm mt-1">
                                    {formFaults.terms}
                                </p>
                            )}

                        </div>

                    </div>


                    {/* Error Count */}
                    {hasTouched && errorCount > 0 && (
                        <p className="text-red-600 text-sm mt-4">
                            {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
                        </p>
                    )}


                    {/* Apply Button */}
                    <button
                        type="submit"
                        disabled={errorCount > 0}
                        className="w-full mt-4 p-3 rounded font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        Apply
                    </button>

                </form>

            )}

        </main>
    );
}
