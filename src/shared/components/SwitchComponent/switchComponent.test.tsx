import React from "react";
import { Formik } from "formik";
import SwitchComponent, { SwitchComponentProps } from ".";
import renderWithContext from "../../utils/renderWithContext";
import { screen } from "@testing-library/react";

const getFormikWrappedField = (props?: Omit<SwitchComponentProps, "name">) => (
  <Formik initialValues={{ checked: false }} onSubmit={jest.fn()}>
    <SwitchComponent name="available" {...props} />
  </Formik>
);

describe("<SwitchComponent />", () => {
  it("Should onChange when clicked", async () => {
    // Arrange
    const mockChangeHandler = jest.fn();
    const { user } = renderWithContext(
      getFormikWrappedField({ onChange: mockChangeHandler })
    );
    const switchField = screen.getByRole("switch");

    await user.click(switchField);

    expect(mockChangeHandler).toHaveBeenCalledTimes(1);
  });

  it("Should be toggled Off if checked is false", async () => {
    renderWithContext(getFormikWrappedField({ checked: false }));
    const switchField = screen.getByRole("switch");

    expect(switchField).not.toBeChecked();
  });

  it("Should be toggled On if checked is true", async () => {
    renderWithContext(getFormikWrappedField({ checked: true }));
    const switchField = screen.getByRole("switch");

    expect(switchField).toBeChecked();
  });
});
