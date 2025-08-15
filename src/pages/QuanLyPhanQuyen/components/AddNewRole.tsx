import Button from "@/components/design/Button/Button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/design/Dialog/Dialog";
import { MultiSelectWithConfirm } from "@/components/design/Select/MultiSelectWithConfirm";
import ApplyBtn from "@/components/shared/ApplyBtn";
import CancelBtn from "@/components/shared/CancelBtn";
import UserMultiSelect from "@/components/shared/UserMultiSelect";
import { Option } from "@/components/shared/UserMultiSelect/UserMultiSelect";
import { Plus } from "lucide-react";
import { useState } from "react";

const options = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
  { value: "next", label: "Next.js" },
  { value: "nuxt", label: "Nuxt.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];
export function generateSampleOptions(): Option[] {
  return Array.from({ length: 10 }, (_, index) => ({
    value: `user${index + 1}`,
    label: `User ${index + 1}`,
    id: index + 1,
    email: `user${index + 1}@example.com`,
    role: "user",
    name: `user${index + 1}`,
    disabled: false,
  }));
}

const AddNewRole = () => {
  const [value, setValue] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (newValue: string[]) => {
    setValue(newValue);
    setError("");
  };

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            status="success"
            leftIcon={<Plus strokeWidth={2} width={16} />}
          >
            Thêm
          </Button>
        </DialogTrigger>
        <DialogContent closeOnOutsideClick={false} className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex gap-x-1 items-center">
              <Plus strokeWidth={2} width={15} /> Thêm mới
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 px-5">
            <div className="form-group">
              <label htmlFor="">Nhập mã AD, mã nhân viên</label>
              <UserMultiSelect
                value={generateSampleOptions()}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="">Lựa chọn phân quyền</label>
              <MultiSelectWithConfirm
                value={value}
                onChange={handleChange}
                options={options}
                placeholder="Chọn"
                error={error}
                searchable={false}
                loading={loading}
              />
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

export default AddNewRole;
