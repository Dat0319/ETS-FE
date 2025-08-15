import Button from "@/components/design/Button/Button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/design/Dialog/Dialog";
import DateInputPicker from "@/components/design/Input/DateInputPicker";
import { FormSelect } from "@/components/design/Select/FormSelect";
import ApplyBtn from "@/components/shared/ApplyBtn";
import CancelBtn from "@/components/shared/CancelBtn";
import { Download } from "lucide-react";
import { useState } from "react";

const options = [
  { value: "1", label: "Danh sách phân quyền" },
  { value: "2", label: "Xuất log lịch sử thao tác" },
];
const DownloadBtn = () => {
  const [value, setValue] = useState<string>("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (newValue: string) => {
    setValue(newValue);
    setError("");
  };

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            status="success-outline"
            leftIcon={<Download width={16} strokeWidth={1} />}
          >
            Tải về
          </Button>
        </DialogTrigger>
        <DialogContent closeOnOutsideClick={false}>
          <DialogHeader>
            <DialogTitle className="flex gap-x-1 items-center">
              <Download width={16} strokeWidth={1} /> Tải về
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 px-5">
            <div className="form-group">
              <label htmlFor="">Lựa chọn phân quyền</label>
              <FormSelect
                value={value}
                onChange={handleChange}
                options={options}
                placeholder="Chọn"
              />
            </div>
            <div className="grid grid-cols-2 gap-x-3.5 md:gap-x-5">
              <div className="form-group w-full">
                <label htmlFor="">Từ ngày</label>
                <DateInputPicker placeholderText="Chọn" />
              </div>
              <div className="form-group w-full">
                <label htmlFor="">Đến ngày</label>
                <DateInputPicker placeholderText="Chọn" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <CancelBtn />
            <ApplyBtn />
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DownloadBtn;
