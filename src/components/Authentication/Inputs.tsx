import {
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  InputGroup,
  InputRightElement,
} from "@chakra-ui/react";
import { useField } from "formik";
import { useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

export const MyTextInput: React.FC<any> = ({ label, ...props }) => {
  const [field, meta] = useField(props);
  return (
    <>
      <FormControl isInvalid={meta.touched && meta.error ? true : false}>
        <FormLabel fontSize="xs">{label}</FormLabel>
        <Input {...field} {...props} fontSize="xs" />
        {meta.touched && meta.error ? (
          <FormErrorMessage fontSize="xs">{meta.error}</FormErrorMessage>
        ) : null}
      </FormControl>
    </>
  );
};

export const MyPasswordInput: React.FC<any> = ({ label, ...props }) => {
  const [field, meta] = useField(props);

  const [show, setShow] = useState(false);
  const handleClick = () => setShow(!show);

  return (
    <>
      <FormControl isInvalid={meta.touched && meta.error ? true : false}>
        <FormLabel fontSize="xs">{label}</FormLabel>
        <InputGroup size="md">
          <Input
            pr="4.5rem"
            type={show ? "text" : "password"}
            {...field}
            {...props}
            fontSize="xs"
          />
          <InputRightElement width="4.5rem">
            <Button h="1.75rem" size="sm" onClick={handleClick} fontSize="xs">
              {show ? "Hide" : "Show"}
            </Button>
          </InputRightElement>
        </InputGroup>
        {meta.touched && meta.error ? (
          <FormErrorMessage fontSize="xs">{meta.error}</FormErrorMessage>
        ) : null}
      </FormControl>
    </>
  );
};

interface SubmitButtonProp {
  isSubmitting: boolean;
}

export const SubmitButton: React.FC<SubmitButtonProp> = ({ isSubmitting }) => {
  return (
    <Button mt={4} colorScheme="gray" type="submit" disabled={isSubmitting}>
      {isSubmitting ? (
        <>
          <ClipLoader size={12} />
        </>
      ) : (
        <>Submit</>
      )}
    </Button>
  );
};
