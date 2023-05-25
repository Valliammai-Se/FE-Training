import React, { FC } from "react";
import { Form, Formik, FormikConfig } from "formik";
import { User } from "../../models/user.model";
import InputField from "../../shared/components/InputField";
import { Button } from "antd";
import loginValidation from "./loginForm.validation";
import { useNavigate } from "react-router-dom";
import { AppRoutes } from "../../routes/routeConstants/appRoutes";

import "./loginForm.scss";

interface LoginFormProps {}

const LoginForm: FC<LoginFormProps> = ({}) => {
  const navigate = useNavigate();

  const handleSubmit: FormikConfig<User>["onSubmit"] = () =>
    navigate(AppRoutes.HOME);

  return (
    <div className="login-form">
      <h1>Welcome</h1>
      <div>
        <Formik
          initialValues={new User()}
          validationSchema={loginValidation}
          onSubmit={handleSubmit}
        >
          {({}) => (
            <Form>
              <InputField type="email" name="email" placeholder="Enter Email" />
              <InputField
                type="password"
                name="password"
                placeholder="Enter Password"
              />
              <div className="mt-5">
                <Button htmlType="submit" type="primary" className="mr-4">
                  Login
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default LoginForm;
