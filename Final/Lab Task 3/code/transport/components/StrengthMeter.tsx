type Props = {
    password: string;
};

export default function StrengthMeter(props: Props) {

    const password = props.password;

    let strength = "Weak";
    let color = "bg-red-500 w-1/3";

    if (
        password.length >= 8 &&
        /[A-Z]/.test(password) &&
        /[0-9]/.test(password)
    ) {
        strength = "Strong";
        color = "bg-green-500 w-full";
    }
    else if (password.length >= 8) {
        strength = "Medium";
        color = "bg-yellow-500 w-2/3";
    }

    if (password === "") {
        return null;
    }

    return (
        <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                    className={"h-2 rounded-full " + color}
                />
            </div>

            <p className="text-sm mt-1">
                Password Strength: {strength}
            </p>
        </div>
    );
}
