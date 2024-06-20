"use client";
import React from "react";
import { Formik, Form } from "formik";
import { VStack } from "@chakra-ui/react";
import { MyTextInput, MyPasswordInput, SubmitButton } from "./Inputs";
import { LoginSchema, loginInitialValues } from "@/schema/auth/authSchema";
import { instance as AuthInstance } from "@/axios/auth";
import displayToast from "../utils/displayToast";
import { useRouter } from 'next/navigation'

interface formValues {
  email: string;
  passwd: string;
}

const Login = () => {

  const router = useRouter();

  const handleLogin = async (
    values: formValues,
    setSubmitting: any,
    resetForm: any
  ) => {
    try {
      const response = await AuthInstance.post("/login", values);
      resetForm();
      displayToast(true, response.data.message);
      router.replace("/chats");
    } catch (error: any) {
      displayToast(false, error.response.data.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Formik
        initialValues={loginInitialValues}
        validationSchema={LoginSchema}
        onSubmit={(values, { setSubmitting, resetForm }) => {
          handleLogin(values, setSubmitting, resetForm);
        }}
      >
        {(formik) => (
          <Form>
            {/*from formik - handles onsubmit*/}
            <VStack spacing={4}>
              <MyTextInput
                name="email"
                placeholder="Enter your email"
                type="email"
                label="Email"
              />
              <MyPasswordInput
                name="passwd"
                label="Password"
                placeholder="Enter your Password"
              />
              <SubmitButton isSubmitting={formik.isSubmitting} />
            </VStack>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Login;
