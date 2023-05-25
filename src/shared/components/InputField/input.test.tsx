import React from "react";
import { screen } from "@testing-library/react";
import { Formik } from "formik";
import { User } from "../../../models/user.model";
import InputField from ".";
import renderWithContext from "../../utils/renderWithContext";
import * as Yup from "yup";

const getFormikWrappedField = () => (
  <Formik
    initialValues={new User()}
    validationSchema={Yup.object().shape({
      email: Yup.string().email().required().label("Email"),
    })}
    onSubmit={jest.fn()}
  >
    <InputField name="email" type="email" placeholder="Enter Email" />
  </Formik>
);

describe("<InputField />", () => {
  it.each([["Email must be a valid email", "Email is a required field"]])(
    "Should not have any validation error when input loads",
    async (errorMessage) => {
      // Arrange
      renderWithContext(getFormikWrappedField());

      // Assert
      expect(screen.queryByText(errorMessage)).toBeNull();
    }
  );

  it("Should have validation error when input is empty", async () => {
    // Arrange
    const { user } = renderWithContext(getFormikWrappedField());
    const input = screen.getByPlaceholderText(/Enter Email/i);

    // Act
    // Simulate Blur Event
    await user.click(input);
    await user.click(document.body);

    // Assert
    expect(screen.getByText(/Email is a required field/i)).toBeInTheDocument();
  });

  it("Should have validation error when input value is invalid", async () => {
    // Arrange
    const { user } = renderWithContext(getFormikWrappedField());
    const input = screen.getByPlaceholderText(/Enter Email/i);

    // Act
    await user.type(input, "test");
    await user.click(document.body);

    // Assert
    expect(
      screen.getByText(/Email must be a valid email/i)
    ).toBeInTheDocument();
  });
});
