import { cn } from "@/utils/cn";
import { Upload } from "lucide-react";
import { useRef } from "react";
import Button from "../design/Button/Button";
import Input, { InputProps } from "../design/Input";
interface FileInputProps extends InputProps {}

const InputFile = ({ className, ...rest }: FileInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };
  return (
    <div className={cn("w-full", className)}>
      <Input
        ref={inputRef}
        {...rest}
        type="file"
        className="hidden"
        name=""
        id=""
      />
      <Button
        className="w-full justify-start px-[5px]"
        status="default"
        leftIcon={
          <span className="bg-[#F2F2F2] flex items-center h-[25px] px-2.5 rounded">
            <Upload width={16} /> Chọn file
          </span>
        }
        onClick={handleButtonClick}
      >
        Không tệp nào được chọn
      </Button>
    </div>
  );
};

export default InputFile;
