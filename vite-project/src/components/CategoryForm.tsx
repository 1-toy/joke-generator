import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

interface Props {
  onSubmit: (category: string) => void;
}

const CategoryForm = ({ onSubmit }: Props) => {
  return (
    <Formik
      initialValues={{ category: "Any" }}
      validationSchema={Yup.object({
        category: Yup.string().required("Please select a category"),
      })}
      onSubmit={(values) => {
        onSubmit(values.category);
      }}
    >
      <Form className="flex flex-col items-center gap-4 mt-6">
        <Field
          as="select"
          name="category"
          className="border rounded p-2"
        >
          <option value="Any">Any</option>
          <option value="Programming">Programming</option>
          <option value="Pun">Pun</option>
          <option value="Dark">Dark</option>
          <option value="Misc">Misc</option>
          <option value="Spooky">Spooky</option>
          <option value="Christmas">Christmas</option>
        </Field>

        <ErrorMessage
          name="category"
          component="div"
          className="text-red-500"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Get Joke
        </button>
      </Form>
    </Formik>
  );
};

export default CategoryForm;