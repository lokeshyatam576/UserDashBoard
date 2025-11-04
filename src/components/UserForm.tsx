import { Formik, Field, Form, FieldArray } from "formik";
import * as Yup from "yup";
import { useAppDispatch } from "../store/hooks";
import { createUser, updateUser } from "../store/usersSlice";
import { useNavigate } from "react-router-dom";
import { User } from "../types/User";

interface UserFormProps {
  initialData?: User;
  isEdit?: boolean;
}

const roles = ["Admin", "Editor", "Viewer"] as const;

const validationSchema = Yup.object({
  name: Yup.string().min(3).max(50).required("Required"),
  username: Yup.string().min(3).max(20).required("Required"),
  email: Yup.string().email("Invalid email").max(100).required("Required"),
  phone: Yup.string().max(20).required("Required"),
  website: Yup.string().url("Invalid URL").max(100).required("Required"),
  skills: Yup.array().of(Yup.string().min(2).max(10).required()).min(1),
  //availableSlots: Yup.array().of(Yup.date().min(new Date(), "Future date only")),
  isActive: Yup.boolean().oneOf([true], "Must be active"),
  address: Yup.object({
    street: Yup.string().min(5).max(100).required("Required"),
    city: Yup.string().min(2).max(50).required("Required"),
    zipcode: Yup.string().matches(/^\d{5,10}$/, "5-10 digits").required("Required"),
  }),
  company: Yup.object({
    name: Yup.string().min(2).max(100).required("Required"),
  }),
  role: Yup.mixed().oneOf(roles).required("Required"),
});

export const UserForm = ({ initialData, isEdit }: UserFormProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values: Omit<User, "id"> | User) => {
    if (isEdit && initialData?.id) {
      dispatch(updateUser({ id: initialData.id, data: values }));
    } else {
      dispatch(createUser(values as Omit<User, "id">));
    }
    navigate("/"); // go back to list
  };

  return (
    <Formik
      initialValues={{
        name: initialData?.name || "",
        username: initialData?.username || "",
        email: initialData?.email || "",
        phone: initialData?.phone || "",
        website: initialData?.website || "",
        isActive: initialData?.isActive ?? true,
        skills: initialData?.skills || [""],
        availableSlots: initialData?.availableSlots || [],
        address: initialData?.address || { street: "", city: "", zipcode: "" },
        company: initialData?.company || { name: "" },
        role: initialData?.role || "Viewer",
      }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ values, errors, touched }) => (
        <Form style={{ maxWidth: "600px", margin: "20px auto" }}>
          <h1>{isEdit ? "Edit User" : "Create User"}</h1>

          {/* Name */}
          <div>
            <label>Name</label>
            <Field name="name" />
            {errors.name && touched.name && <div>{errors.name}</div>}
          </div>

          {/* Username */}
          <div>
            <label>Username</label>
            <Field name="username" />
            {errors.username && touched.username && <div>{errors.username}</div>}
          </div>

          {/* Email */}
          <div>
            <label>Email</label>
            <Field name="email" type="email" />
            {errors.email && touched.email && <div>{errors.email}</div>}
          </div>

          {/* Phone */}
          <div>
            <label>Phone</label>
            <Field name="phone" />
            {errors.phone && touched.phone && <div>{errors.phone}</div>}
          </div>

          {/* Website */}
          <div>
            <label>Website</label>
            <Field name="website" />
            {errors.website && touched.website && <div>{errors.website}</div>}
          </div>

          {/* Role */}
          <div>
            <label>Role</label>
            <Field as="select" name="role">
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Field>
            {errors.role && touched.role && <div>{errors.role}</div>}
          </div>

          {/* Active */}
          <div>
            <label>Active</label>
            <Field type="checkbox" name="isActive" />
            {errors.isActive && touched.isActive && <div>{errors.isActive}</div>}
          </div>

          {/* Skills */}
          <div>
            <label>Skills</label>
            <FieldArray name="skills">
              {(arrayHelpers) => (
                <div>
                  {values.skills.map((skill, index) => (
                    <div key={index}>
                      <Field name={`skills.${index}`} />
                      <button type="button" onClick={() => arrayHelpers.remove(index)}>
                        -
                      </button>
                      <button type="button" onClick={() => arrayHelpers.insert(index + 1, "")}>
                        +
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </FieldArray>
          </div>

          {/* Available Slots */}
          {/* <div>
            <label>Available Slots</label>
            <FieldArray name="availableSlots">
              {(arrayHelpers) => (
                <div>
                  {values.availableSlots.map((slot, index) => (
                    <div key={index}>
                      <Field type="datetime-local" name={`availableSlots.${index}`} />
                      <button type="button" onClick={() => arrayHelpers.remove(index)}>
                        -
                      </button>
                      <button type="button" onClick={() => arrayHelpers.insert(index + 1, "")}>
                        +
                      </button>
                    </div>
                  ))}
                  <button type="button" onClick={() => arrayHelpers.push("")}>
                    Add Slot
                  </button>
                </div>
              )}
            </FieldArray>
          </div> */}

          {/* Address */}
          <div>
            <label>Street</label>
            <Field name="address.street" />
            {errors.address?.street && touched.address?.street && <div>{errors.address.street}</div>}

            <label>City</label>
            <Field name="address.city" />
            {errors.address?.city && touched.address?.city && <div>{errors.address.city}</div>}

            <label>Zipcode</label>
            <Field name="address.zipcode" />
            {errors.address?.zipcode && touched.address?.zipcode && <div>{errors.address.zipcode}</div>}
          </div>

          {/* Company */}
          <div>
            <label>Company Name</label>
            <Field name="company.name" />
            {errors.company?.name && touched.company?.name && <div>{errors.company.name}</div>}
          </div>

          <button type="submit" style={{ marginTop: "20px" }}>
            {isEdit ? "Update User" : "Create User"}
          </button>
        </Form>
      )}
    </Formik>
  );
};
