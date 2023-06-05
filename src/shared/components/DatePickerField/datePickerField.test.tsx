import React, { ComponentProps } from "react";
import DatePicker from ".";
import renderWithContext from "../../utils/renderWithContext";
import { screen } from "@testing-library/react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { Button } from "antd";
import moment from "moment";

const validationSchema = Yup.object().shape({
  startDate: Yup.date().required().label("Start Date"),
});

const formikWrappedField = (
  props?: Omit<ComponentProps<typeof DatePicker.Formik>, "name">
) => (
  <Formik
    initialValues={{ startDate: "" }}
    onSubmit={jest.fn()}
    validationSchema={validationSchema}
  >
    <Form>
      <DatePicker.Formik name="startDate" {...props} />
      <Button htmlType="submit">Add</Button>
    </Form>
  </Formik>
);

describe("<DatePicker />", () => {
  it("Should Render Title if passed as prop", () => {
    const title = "Start Date";

    renderWithContext(<DatePicker name="startDate" title={title} />);

    expect(screen.getByText(title)).toBeInTheDocument();
  });

  it("Should not Render Title if not passed", () => {
    const { container } = renderWithContext(<DatePicker name="startDate" />);

    expect(
      container.getElementsByClassName("dropdown-field__title").length
    ).toBeFalsy();
  });

  it("Should Render Selected Date", async () => {
    const { user } = renderWithContext(<DatePicker name="startDate" />);
    const dateField = screen.getByRole("textbox");
    const selectedDate = "2023-02-02";

    await user.type(dateField, selectedDate);

    expect(dateField).toHaveValue(selectedDate);
  });

  it("Should Render Today When Today Button is Clicked", async () => {
    const { user } = renderWithContext(<DatePicker name="startDate" />);
    const dateField = screen.getByRole("textbox");
    const selectedDate = moment().format("YYYY-MM-DD");

    await user.click(dateField);
    const today = screen.getByText(/today/i);

    await user.click(today);

    expect(dateField).toHaveValue(selectedDate);
  });
});

describe("<DatePicker.Formik />", () => {
  it("Should Show Error when validation Fails", async () => {
    const { user } = renderWithContext(formikWrappedField());
    const submitButton = screen.getByRole("button", { name: "Add" });

    await user.click(submitButton);

    expect(
      screen.getByText(/Start Date is a required Field/i)
    ).toBeInTheDocument();
  });

  it.each([["Start Date is a required Field"]])(
    "Should not show any errors when Form Loads",
    (errorMessage) => {
      renderWithContext(formikWrappedField());
      expect(screen.queryByText(errorMessage)).toBeNull();
    }
  );

  it.each([["Start Date is a required Field"]])(
    "Should not Show Error when validation pass",
    async (errorMessage) => {
      const { user } = renderWithContext(formikWrappedField());
      const dateField = screen.getByRole("textbox");
      const submitButton = screen.getByRole("button", { name: "Add" });

      await user.click(dateField);
      const today = screen.getByText(/today/i);

      await user.click(today!);
      await user.click(submitButton);

      expect(screen.queryByText(errorMessage)).not.toBeInTheDocument();
    }
  );
});
