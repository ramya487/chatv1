"use client";
import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { VStack } from "@chakra-ui/react";
import { MyTextInput, MyPasswordInput, SubmitButton } from "./Inputs";
import { LoginSchema, loginInitialValues } from "@/app/schema/auth/authSchema";

const Login = () => {
  return (
    <div>
      <Formik
        initialValues={loginInitialValues}
        validationSchema={LoginSchema}
        onSubmit={(values) => {
          alert(JSON.stringify(values, null, 2));
        }}
      >
        <Form> {/*from formik - handles onsubmit*/}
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
            <SubmitButton />
          </VStack>
        </Form>
      </Formik>
    </div>
  );
};

export default Login;
