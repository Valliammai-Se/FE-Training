import React from "react";
import renderWithContext from "../../utils/renderWithContext";
import Dropdown from ".";
import { screen } from "@testing-library/react";
import { Gender } from "../../../enums/genders.enum";
import { Form, Formik } from "formik";

const formikWrappedField = () => (
  <Formik initialValues={{ gender: "" }} onSubmit={jest.fn()}>
    <Form>
      <Dropdown.Formik
        name="gender"
        options={[
          { label: "Male", value: Gender.MALE },
          { label: "Female", value: Gender.FEMALE },
        ]}
      />
    </Form>
  </Formik>
);

describe("<Dropdown />", () => {
  it("Should Render Title if passed as prop", () => {
    const title = "Gender";

    renderWithContext(<Dropdown name="gender" title={title} />);

    expect(screen.getByText(title)).toBeInTheDocument();
  });

  it("Should not Render Title if not passed", () => {
    const { container } = renderWithContext(<Dropdown name="gender" />);

    expect(
      container.getElementsByClassName("dropdown-field__title").length
    ).toBeFalsy();
  });

  it("Should Render Selected Option", async () => {
    const { user } = renderWithContext(
      <Dropdown
        name="gender"
        options={[
          { label: "Male", value: Gender.MALE },
          { label: "Female", value: Gender.FEMALE },
        ]}
      />
    );

    const dropdown = screen.getByRole("combobox") as HTMLInputElement;

    // Open Dropdown Menu
    await user.click(dropdown);

    // Get Male Option
    const maleOption = screen.getByTitle("Male") as HTMLOptionElement;

    const options = screen.getByRole("listbox");

    // Click Male Option
    await user.click(maleOption);

    expect(
      Array.from(options.children).filter(
        (elem) => elem.getAttribute("aria-selected") === "true"
      ).length
    ).toBe(1);
  });

  it("Should Render no value if no option is selected", async () => {
    const { user } = renderWithContext(
      <Dropdown
        name="gender"
        options={[
          { label: "Male", value: Gender.MALE },
          { label: "Female", value: Gender.FEMALE },
        ]}
      />
    );

    const dropdown = screen.getByRole("combobox") as HTMLInputElement;

    // Open Dropdown Menu
    await user.click(dropdown);

    const options = screen.getByRole("listbox");

    // Move from dropdown without selecting any option
    await user.tab();

    expect(
      Array.from(options.children).filter(
        (elem) => elem.getAttribute("aria-selected") === "true"
      ).length
    ).toBe(0);
  });
});

describe("<Dropdown.Formik />", () => {
  it("Should Render Selected Option with Formik onChange", async () => {
    const { user } = renderWithContext(formikWrappedField());

    const dropdown = screen.getByRole("combobox") as HTMLInputElement;

    // Open Dropdown Menu
    await user.click(dropdown);

    // Get Male Option
    const femaleOption = screen.getByTitle("Female") as HTMLOptionElement;

    // Click Female Option
    await user.click(femaleOption);

    const options = screen.getByRole("listbox");

    expect(
      Array.from(options.children).filter(
        (elem) => elem.getAttribute("aria-selected") === "true"
      ).length
    ).toBe(1);
  });

  it("Should Render no value If no option selected with Formik onChange", async () => {
    const { user } = renderWithContext(formikWrappedField());

    const dropdown = screen.getByRole("combobox") as HTMLInputElement;

    // Open Dropdown Menu
    await user.click(dropdown);

    // Move from Dropdown without selecting any option
    await user.tab();

    const options = screen.getByRole("listbox");

    expect(
      Array.from(options.children).filter(
        (elem) => elem.getAttribute("aria-selected") === "true"
      ).length
    ).toBe(0);
  });
});
