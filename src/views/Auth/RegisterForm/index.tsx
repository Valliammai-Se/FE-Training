import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Input, Button, Checkbox } from "antd";
import "./registerForm.scss";
import { AppRoutes } from "../../../routes/routeConstants/appRoutes";

export interface RegisterFormValues {
  name: string;
  position: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string; 
  terms?: boolean; 
}


const schema = yup.object().shape({
  name: yup.string().required("Admin Name is required"),
  position: yup.string().required("Position is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string(),
  password: yup.string().min(6, "Min 6 characters").required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm Password"),
  terms: yup.bool().oneOf([true], "You must agree to terms"),
});

const RegisterForm = () => {
  const [agree, setAgree] = useState(false);
const {
  control,
  handleSubmit,
  formState: { errors },
} = useForm({
     mode: "onBlur",           // Validate when input loses focus
  reValidateMode: "onBlur", // Re-validate on blur as well
  resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      position: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    console.log("Registering:", data);
    // Handle registration logic here
  };

  return (
    <div className="register-wrapper">
      <form className="register-form" onSubmit={handleSubmit(onSubmit)}>
        <h2 className="form-title">Let's create your account</h2>
        <p className="subtext">
          Already have an account? <a href={AppRoutes.LOGIN}>Login</a>
        </p>

        <Controller
          name="name"
          control={control}
          render={({ field }) => <Input {...field} placeholder="Admin Name" size="large"/>}
        />
        <span className="error">{errors.name?.message}</span>

        <Controller
          name="position"
          control={control}
          render={({ field }) => <Input {...field} placeholder="Position" size="large"/>}
        />
        <span className="error">{errors.position?.message}</span>

        <Controller
          name="email"
          control={control}
          render={({ field }) => <Input {...field} placeholder="Email" size="large"/>}
        />
        <span className="error">{errors.email?.message}</span>

        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <Input  {...field} addonBefore="+1" placeholder="Phone Number (optional)" size="large"/>
          )}
        />
        <span className="error">{errors.phone?.message}</span>

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <Input.Password {...field} placeholder="Create Password" size="large"/>
          )}
        />
        <span className="error">{errors.password?.message}</span>

        <Controller
          name="confirmPassword"
          control={control}
          render={({ field }) => (
            <Input.Password {...field} placeholder="Confirm Password" size="large"/>
          )}
        />
        <span className="error">{errors.confirmPassword?.message}</span>

        <div className="terms-row">
          <Controller
            name="terms"
            control={control}
            render={({ field }) => (
              <Checkbox {...field} onChange={(e) => field.onChange(e.target.checked)}>
                <span className="terms-text">
                   <a href="#">Agree to terms & condition</a>
                </span>
              </Checkbox>
            )}
          />
        </div>
        <span className="error">{errors.terms?.message}</span>

        <Button htmlType="submit" type="primary" className="submit-btn" block disabled={!agree}>
          Create
        </Button>
      </form>
      </div>
  );
};

export default RegisterForm;
