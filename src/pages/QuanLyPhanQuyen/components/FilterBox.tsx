import Button from "@/components/design/Button/Button";
import Input from "@/components/design/Input";
import { FormSelect } from "@/components/design/Select/FormSelect";
import { Search } from "lucide-react";
import { useState } from "react";

// Flat options
const flatOptions = [
  { value: "option1", label: "Option 1" },
  { value: "option2", label: "Option 2" },
  { value: "option3", label: "Option 3", disabled: true },
  { value: "option5", label: "Option 4" },
  { value: "option6", label: "Option 5" },
  { value: "option7", label: "Option 6" },
  { value: "option8", label: "Option 7" },
];

const FilterBox = () => {
  const [filter, setFilter] = useState({
    q: "",
    role: "",
  });
  return (
    <div className="box box-pacing">
      <div className="flex flex-col md:flex-row items-end gap-x-5 gap-y-4">
        <div className="form-group md:flex-1 w-full">
          <label htmlFor="inputFilter">Phân quyền</label>
          <FormSelect
            value={filter.role}
            onChange={(val) => setFilter((pre) => ({ ...pre, role: val }))}
            options={flatOptions}
            placeholder="Chọn"
          />
        </div>
        <div className="form-group md:flex-1 w-full">
          <label htmlFor="inputFilter">Tìm kiếm</label>
          <Input placeholder="Nhập" />
        </div>

        <Button
          className="md:flex-1 w-full"
          status="primary"
          leftIcon={<Search width={15} />}
        >
          Tìm kiếm
        </Button>
      </div>
    </div>
  );
};

export default FilterBox;
