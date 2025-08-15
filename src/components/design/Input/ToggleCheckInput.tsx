import { InputHTMLAttributes } from "react";
import s from "./input.module.css";

const ToggleCheckInput = (props: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <label className={s.switchCheckbox}>
      <input type="checkbox" {...props} />
      <span className={s.slider}></span>
    </label>
  );
};

export default ToggleCheckInput;
