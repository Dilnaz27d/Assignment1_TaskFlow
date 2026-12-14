import { useState } from 'react';

// Reusable hook for simple controlled forms.
// Used by the login form, the profile form and the task form.
//
//   const { values, handleChange, reset } = useForm({ email: '', password: '' });
//   <input name="email" value={values.email} onChange={handleChange} />
export function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const reset = () => setValues(initialValues);

  return { values, setValues, handleChange, reset };
}
