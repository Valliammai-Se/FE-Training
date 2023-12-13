import React from "react";
import { Form, Formik, FormikConfig } from "formik";
import { User } from "../../models/user.model";
import InputField from "../../shared/components/InputField";
import { Button } from "antd";
import loginValidation from "./loginForm.validation";
import useRedirect from "../../shared/hooks/useRedirect";
import { INPUT_TYPE } from "../../enums/inputType";

import styles from "./loginForm.module.scss";

const LoginForm = () => {
  const { navigateToHome } = useRedirect();

  const handleSubmit: FormikConfig<User>["onSubmit"] = () => navigateToHome();

  return (
    <div className={styles["login-form"]} >
      <h1>Welcome</h1>
      <div>
        <Formik
          initialValues={new User()}
          validationSchema={loginValidation}
          onSubmit={handleSubmit}
        >
          <Form>
            <InputField
              type={INPUT_TYPE.EMAIL}
              name="email"
              placeholder="Enter Email"
            />
            <InputField
              type={INPUT_TYPE.PASSWORD}
              name="password"
              placeholder="Enter Password"
            />
            <div className="mt-5">
              <Button htmlType="submit" type="primary" className="mr-4">
                Login
              </Button>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default LoginForm;
