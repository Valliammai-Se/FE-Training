import React, { FC } from "react";
import OtpInput from "react-otp-input";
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
					className={styles["otp-field"]}
					value={value}
					onChange={(otp: string) => onChange?.(otp)}
					numInputs={numInputs}
				/>
			</div>}
		</Field>
	);
};

export default OTPField;

