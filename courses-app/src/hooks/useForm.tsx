// 

import React, { useState } from "react";

type ValidationProps = {
  name: string;
  value: string;
};

export type FormValues = {
  [key: string]: string;
}

type FormErrors = {
  [key: string]: string;
}

const useForm = (callback: () => void) => {
  const [values, setValues] = useState<FormValues>({});
  const [errors, setErrors] = useState<FormErrors>({});

  const validateField = (name: string, value: string): string => {
    return '';
  };

  const validate = ({ name, value }: ValidationProps) => {
    const error = validateField(name, value);
    
    if (error) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: error
      }));
    } else {
      setErrors(prevErrors => {
        const { [name]: _, ...rest } = prevErrors;
        return rest;
      });
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    event.persist();

    const { name, value } = event.target;

    validate({ name, value });

    setValues(prevValues => ({
      ...prevValues,
      [name]: value,
    }));
  };

  const reset = () => {
    setValues({});
    setErrors({});
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (event) event.preventDefault();

    callback();
    reset();
  };

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
    reset
  };
}

export default useForm;