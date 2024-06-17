"use client";
import React from "react";
import { Formik, Form } from "formik";

import { HStack, VStack } from "@chakra-ui/react";
import { MyTextInput, MyPasswordInput, SubmitButton } from "./Inputs";
import {
  SignupSchema,
  signupInitialValues,
} from "@/app/schema/auth/authSchema";

const Signup = () => {
  return (
    <div>
      <Formik
        initialValues={signupInitialValues}
        validationSchema={SignupSchema}
        onSubmit={(values) => {
          alert(JSON.stringify(values, null, 2));
        }}
      >
        <Form>
          <VStack spacing={4}>
            <MyTextInput
              label="Name"
              type="text"
              name="username"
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
            <SubmitButton />
          </VStack>
        </Form>
      </Formik>
    </div>
  );
};

export default Signup;
