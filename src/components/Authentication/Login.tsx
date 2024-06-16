"use client";
import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { VStack } from "@chakra-ui/react";
import { MyEmailInput, MyPasswordInput, SubmitButton } from "./Inputs";

const Login = () => {
  return (
    <div>
      <Formik
        initialValues={{ email: "", passwd: "" }}
        validationSchema={Yup.object({
          email: Yup.string()
            .email("Invalid email address")
            .required("Required"),
          passwd: Yup.string().required("Required"),
        })}
        onSubmit={(values) => {
          alert(JSON.stringify(values, null, 2));
        }}
      >
        <Form> {/*from formik - handles on submit*/}
          <VStack spacing={4}>
            <MyEmailInput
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
