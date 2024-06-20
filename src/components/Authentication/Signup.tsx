"use client";
import React from "react";
import { Formik, Form } from "formik";

import { HStack, VStack } from "@chakra-ui/react";
import { MyTextInput, MyPasswordInput, SubmitButton } from "./Inputs";
import { SignupSchema, signupInitialValues } from "@/schema/auth/authSchema";
import { instance as AuthInstance } from "@/axios/auth";
import displayToast from "../../utils/displayToast";
import generateMessage from "../../utils/messageCheck";

interface formValues {
  name: string;
  email: string;
  passwd: string;
  confirmpass: string;
}

const Signup = () => {

  const handleSignup = async (
    values: formValues,
    setSubmitting: any,
    resetForm: any
  ) => {
    try {
      const response = await AuthInstance.post("/signup", values);
      resetForm();
      displayToast(true, generateMessage(response));
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Formik
        initialValues={signupInitialValues}
        validationSchema={SignupSchema}
        onSubmit={(values, { setSubmitting, resetForm }) => {
          handleSignup(values, setSubmitting, resetForm);
        }}
      >
        {(formik) => (
          <Form>
            <VStack spacing={4}>
              <MyTextInput
                label="Name"
                type="text"
                name="name"
                placeholder="Enter your name"
              />
              <MyTextInput
                label="Email"
                type="email"
                name="email"
                placeholder="Enter your email"
              />
              <HStack spacing={4}>
                <MyPasswordInput
                  label="Password"
                  name="passwd"
                  placeholder="Enter your password"
                />
                <MyPasswordInput
                  label="Confirm Password"
                  name="confirmpass"
                  placeholder="Enter your password"
                />
              </HStack>
              <SubmitButton isSubmitting={formik.isSubmitting} />
            </VStack>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Signup;
