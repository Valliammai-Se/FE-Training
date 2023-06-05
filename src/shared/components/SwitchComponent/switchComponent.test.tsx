import React from "react";
import { Formik } from "formik";
import Switch, { SwitchProps } from ".";
import renderWithContext from "../../utils/renderWithContext";
import { screen } from "@testing-library/react";

const { getByRole } = screen;

const getFormikWrappedField = (props?: Omit<SwitchProps, "name">) => (
  <Formik initialValues={{ active: false }} onSubmit={jest.fn()}>
    <Switch.Formik name="active" {...props} />
  </Formik>
);

describe("<SwitchComponent />", () => {
  it("Should onChange when clicked", async () => {
    const mockChangeHandler = jest.fn();
    const { user } = renderWithContext(
      getFormikWrappedField({ onChange: mockChangeHandler })
    );
    const switchField = getByRole("switch");

    await user.click(switchField);

    expect(mockChangeHandler).toHaveBeenCalledTimes(1);
  });

  it("Should be toggled Off if checked is false", async () => {
    renderWithContext(getFormikWrappedField({ checked: false }));
    const switchField = getByRole("switch");

    expect(switchField).not.toBeChecked();
  });

  it("Should be toggled On if checked is true", async () => {
    renderWithContext(getFormikWrappedField({ checked: true }));
    const switchField = getByRole("switch");

    expect(switchField).toBeChecked();
  });
});
