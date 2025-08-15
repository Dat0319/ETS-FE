import { ChevronDownFull } from "@/assets/icon/components";
import Button from "@/components/design/Button/Button";
import Input from "@/components/design/Input";
import DateInputPicker from "@/components/design/Input/DateInputPicker";
import { FormSelect } from "@/components/design/Select/FormSelect";
import useResponsive from "@/hooks/useResponsive";
import { CommonProps } from "@/types/common";
import { cn } from "@/utils/cn";
import { Search } from "lucide-react";
import { useState } from "react";

interface IProp extends CommonProps {
  isAdvance?: boolean;
}
const FilterBox = ({ className }: IProp) => {
  const { smaller } = useResponsive();
  const [isShow, setIsShow] = useState(true);
  return (
    <div className={cn("box box-pacing my-4 md:my-5", className)}>
      {smaller.md && (
        <div className="font-bold flex items-center">
          Tìm kiếm yêu cầu
          <button onClick={() => setIsShow(!isShow)} className="ml-2">
            {isShow ? (
              <ChevronDownFull width={8} className="rotate-180" />
            ) : (
              <ChevronDownFull width={8} />
            )}
          </button>
        </div>
      )}

      {(isShow || !smaller.md) && (
        <>
          <hr className="hr my-3 block md:hidden" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-0 md:gap-5">
            <div className="form-group">
              <label htmlFor="">Tiêu đề</label>
              <Input placeholder="Nhập" />
            </div>
            <div className="form-group">
              <div className="flex gap-x-4 md:gap-x-5">
                <div className="form-group flex-1">
                  <label htmlFor="">Phê duyệt từ ngày</label>
                  <DateInputPicker placeholderText="Chọn" />
                </div>
                <div className="form-group flex-1">
                  <label htmlFor="">Dến ngày</label>
                  <DateInputPicker placeholderText="Chọn" />
                </div>
              </div>
            </div>
            <div className="form-group">
              <div className="flex gap-x-4 md:gap-x-5">
                <div className="form-group flex-1">
                  <label htmlFor="">Trình phê duyệt từ ngày</label>
                  <DateInputPicker placeholderText="Chọn" />
                </div>
                <div className="form-group flex-1">
                  <label htmlFor="">Dến ngày</label>
                  <DateInputPicker placeholderText="Chọn" />
                </div>
              </div>
            </div>
            <div className="form-group">
              <div className="grid grid-cols-1 md:grid md:grid-cols-2 md:items-end gap-y-4 md:gap-x-5">
                <div className="form-group flex-1">
                  <label htmlFor="">Trình phê duyệt từ ngày</label>
                  <FormSelect options={[]} placeholder="Chọn" />
                </div>
                <Button
                  status="primary"
                  leftIcon={<Search width={15} />}
                  className="flex-1"
                >
                  Tìm kiếm
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default FilterBox;
