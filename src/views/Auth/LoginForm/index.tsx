import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Input, Button } from "antd";

import "./loginForm.scss";
import { validationSchema } from "./LoginValidation";
import UserService from "../../../services/AuthService/auth.service";
import { AppRoutes } from "../../../routes/routeConstants/appRoutes";

interface LoginFormValues {
  email: string;
  password: string;
}
const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const { loginUser } = UserService();
  const onSubmit = async(data: LoginFormValues) => {
        setLoading(true);
      try {
        await loginUser(data, setLoading); // if loginUser already has setLoading(true/false), remove it from there
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
  }
  };

  return (
   <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
  <h1 className="login-title">Welcome back</h1>
  <p className="login-subtext">
    Don't have an account? <a href={AppRoutes.REGISTER}>Signup</a>
  </p>

  <div className="form-group">
    <Controller
      name="email"
      control={control}
      render={({ field }) => (
        <Input {...field} placeholder="Email" size="large" />
      )}
    />
    <span className="error">{errors.email?.message}</span>
  </div>

  <div className="form-group">
    <Controller
      name="password"
      control={control}
      render={({ field }) => (
        <Input.Password {...field} placeholder="Password" size="large" />
      )}
    />
    <span className="error">{errors.password?.message}</span>
    <div className="forgot-password">
      <a href="/forgot-password">Forgot Password</a>
    </div>
  </div>

 <div className="button-wrapper">
  <Button
    htmlType="submit"
    type="primary"
    className="submit-btn"
    size="large"
    loading={loading}
  >
    Login
  </Button>
</div>
</form>

  );
};

export default LoginForm;
