import Button from "@/components/design/Button/Button";
import DateInputPicker from "@/components/design/Input/DateInputPicker";
import { FormSelect } from "@/components/design/Select/FormSelect";
import { Search } from "lucide-react";

const FilterBox = () => {
  return (
    <div className="box box-pacing">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 items-end">
        <div className="form-group">
          <label htmlFor="">Dữ liệu</label>
          <FormSelect options={[]} />
        </div>
        <div className="form-group">
          <label htmlFor="">Thời gian</label>
          <DateInputPicker
            dateFormat="MMMM yyyy"
            showMonthYearPicker
            placeholderText="Chọn"
          />
        </div>
        <Button
          status="primary"
          leftIcon={<Search width={15} />}
          className="w-full col-span-2 md:col-span-1"
        >
          Tìm kiếm
        </Button>
      </div>
    </div>
  );
};

export default FilterBox;
