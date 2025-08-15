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
const FilterBox = ({ className, isAdvance = false }: IProp) => {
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-0 md:gap-5">
            <div className="form-group">
              <label htmlFor="">Loại doanh thu</label>
              <FormSelect options={[]} />
            </div>
            <div className="form-group">
              <label htmlFor="">Chi phí con</label>
              <FormSelect options={[]} />
            </div>
            <div className="form-group">
              <label htmlFor="">Khối</label>
              <FormSelect options={[]} />
            </div>
            <div className="form-group">
              <label htmlFor="">Chi phí con</label>
              <Input placeholder="Nhập" />
            </div>
            {isAdvance ? (
              <>
                <div className="grid grid-cols-2 gap-x-3 md:gap-5">
                  <div className="form-group">
                    <label htmlFor="">Khối</label>
                    <FormSelect options={[]} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="">Từ ngày phát sinh</label>
                    <DateInputPicker placeholderText="Chọn" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-x-3 md:gap-5">
                  <div className="form-group">
                    <label htmlFor="">Đến ngày</label>
                    <DateInputPicker placeholderText="Chọn" />
                  </div>
                  <div className="flex items-end">
                    <Button
                      status="primary"
                      leftIcon={<Search width={15} />}
                      className="w-full"
                    >
                      Tìm kiếm
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-end">
                <Button
                  status="primary"
                  leftIcon={<Search width={15} />}
                  className="w-full"
                >
                  Tìm kiếm
                </Button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default FilterBox;
