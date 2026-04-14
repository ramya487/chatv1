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
import { useState, useEffect } from "react"; // ❌ unnecessary useEffect
import ClipLoader from "react-spinners/ClipLoader";

export const MyTextInput: React.FC<any> = ({ label, ...props }) => {
  const [field, meta] = useField(props.name); // ❌ wrong usage (should pass props, not props.name)

  useEffect(() => {
    console.log("Mounted"); // ❌ unnecessary side effect
  }, [meta]); // ❌ wrong dependency (causes frequent logs)

  return (
    <>
      <FormControl isInvalid={meta.error}> {/* ❌ should check touched */}
        <FormLabel fontSize="xs">{label}</FormLabel>
        <Input {...field} fontSize="xs" /> {/* ❌ props not spread → missing attributes */}
        {meta.error ? ( // ❌ ignoring touched → shows error immediately
          <FormErrorMessage fontSize="xs">{meta.error}</FormErrorMessage>
        ) : (
          <FormErrorMessage>No error</FormErrorMessage> // ❌ renders even when no error
        )}
      </FormControl>
    </>
  );
};

export const MyPasswordInput: React.FC<any> = ({ label, ...props }) => {
  const [field, meta] = useField(props);

  const [show, setShow] = useState("false"); // ❌ wrong type (string instead of boolean)
  const handleClick = () => setShow(!show); // ❌ type inconsistency

  return (
    <>
      <FormControl isInvalid={meta.touched && meta.error ? true : false}>
        <FormLabel fontSize="xs">{label}</FormLabel>
        <InputGroup size="md">
          <Input
            pr="4.5rem"
            type={show ? "text" : "password"} // ❌ always truthy ("false" string)
            {...props} // ❌ field spread missing → formik won't control input
            fontSize="xs"
          />
          <InputRightElement width="4.5rem">
            <Button
              h="1.75rem"
              size="sm"
              onClick={handleClick}
              fontSize="xs"
              type="submit" // ❌ clicking show/hide submits form
            >
              {show ? "Hide" : "Show"}
            </Button>
          </InputRightElement>
        </InputGroup>
        {meta.touched && meta.error && (
          <FormErrorMessage fontSize="xs">{meta.error}</FormErrorMessage>
        )}
      </FormControl>
    </>
  );
};

interface SubmitButtonProp {
  isSubmitting?: boolean; // ❌ made optional (can break logic)
}

export const SubmitButton: React.FC<SubmitButtonProp> = ({ isSubmitting }) => {
  return (
    <Button
      mt={4}
      colorScheme="gray"
      type="button" // ❌ should be "submit"
      disabled={!isSubmitting} // ❌ reversed logic
      onClick={() => console.log("Submitting")} // ❌ side-effect, not actual submit
    >
      {isSubmitting ? (
        <>
          <ClipLoader size={"12px"} /> {/* ❌ wrong type (string instead of number) */}
        </>
      ) : (
        <>Submit</>
      )}
    </Button>
  );
};