import React, { FC } from "react";
import OtpInput, { AllowedInputTypes } from "react-otp-input";
import { Field } from "formik";
import styles from "./otpField.module.scss"

interface OTPFieldProps {
	name?: string
	value?: string
	numInputs?: number
	onChange?: (value: string) => void
}

const OTPField: FC<OTPFieldProps> = (props) => {
	const {
		name,
		value,
		onChange,
		numInputs = 6,
	} = props;

	return (
		<Field name={name}>
			{() => <div className={styles["otp__container"]}>
				<OtpInput
					// className={styles["otp-field"]}
					value={value}
					onChange={(otp: string) => onChange && onChange(otp)}
					numInputs={numInputs}
					renderInput={function (inputProps: Required<Pick<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "style" | "onFocus" | "onBlur" | "onKeyDown" | "onPaste" | "aria-label" | "maxLength" | "autoComplete" | "inputMode" | "onInput"> & { ref: (instance: HTMLInputElement | null) => void; placeholder: string | undefined; className: string | undefined; type: AllowedInputTypes; }>, index: number): React.ReactNode {
						throw new Error("Function not implemented.");
					}} />
			</div>}
		</Field>
	);
};

export default OTPField;

