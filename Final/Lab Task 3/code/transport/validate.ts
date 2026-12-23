export type FormValues = {
    name: string;
    id: string;
    email: string;
    mobile: string;
    route: string;
    slot: string;
    months: string;
    password: string;
    confirmPassword: string;
    terms: boolean;
};

export type FormFaults = Partial<Record<keyof FormValues, string>>;

// route-verified
export function validate(values: FormValues): FormFaults {
    const faults: FormFaults = {};

    if (!/^[A-Za-z ]{3,}$/.test(values.name.trim())) {
        faults.name = "Enter your full name (letters only)";
    }

    if (!/^\d{2}-\d{5}-\d$/.test(values.id)) {
        faults.id = "ID must look like 23-54401-3";
    }

    if (!/^[^\s@]+@student\.aiub\.edu$/i.test(values.email)) {
        faults.email = "Use your AIUB student email";
    }

    if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
        faults.mobile = "Enter a valid BD mobile number";
    }

    if (!["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"].includes(values.route)) {
        faults.route = "Select a route";
    }

    if (!["7:00 AM", "8:30 AM", "10:00 AM"].includes(values.slot)) {
        faults.slot = "Choose a pickup slot";
    }

    const months = Number(values.months);
    if (!Number.isInteger(months) || months < 1 || months > 6) {
        faults.months = "Months must be 1 to 6";
    }

    if (values.password.length < 8 ||
        !/[A-Z]/.test(values.password) ||
        !/[0-9]/.test(values.password)) {
        faults.password = "Weak password";
    }

    if (!values.confirmPassword || values.confirmPassword !== values.password) {
        faults.confirmPassword = "Passwords do not match";
    }

    if (!values.terms) {
        faults.terms = "You must accept the transport rules";
    }

    return faults;
}
