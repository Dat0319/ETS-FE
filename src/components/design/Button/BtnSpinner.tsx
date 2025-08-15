import { cn } from "@utils/cn";
import s from "./Button.module.css";

const DsSpinner = () => {
  return (
    <div className={cn([s["lds-spinner"]])}>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  );
};

export default DsSpinner;
