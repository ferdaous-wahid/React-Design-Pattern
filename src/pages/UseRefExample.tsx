import { useEffect, useRef } from "react";
import CustomInput from "./CustomInput";

const UseRefExample = () => {
  const myRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    myRef.current?.focus();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">useRef</h1>
      <form className="flex">
        <CustomInput ref={myRef} className="border border-blue-500" />
        <button className="btn btn-primary" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default UseRefExample;
