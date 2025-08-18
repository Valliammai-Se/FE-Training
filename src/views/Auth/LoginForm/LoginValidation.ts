import * as Yup from  "yup";

export const validationSchema = Yup.object().shape({
    email:  Yup
    .string()
    .required("Required")
    .email("Invalid email format"),
    password: Yup.string()
      .required('Required!')
  })