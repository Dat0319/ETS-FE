import { ActionXIcon } from "@/assets/icon/components";
import Avatar from "@/components/design/Avatar";
import Input from "@/components/design/Input";
import ScrollBar from "@/components/design/ScrollBar";
import ApplyBtn from "@/components/shared/ApplyBtn";
import CancelBtn from "@/components/shared/CancelBtn";
import useClickOutside from "@/hooks/useClickOutside";
import useResponsive from "@/hooks/useResponsive";
import { User } from "@/types/auth";
import { cn } from "@/utils/cn";
import { ChevronDown, Search, X } from "lucide-react";
import * as React from "react";

export interface Option extends User {
  value: string;
  label: string;
  disabled?: boolean;
}

interface MultiSelectWithConfirmProps {
  value: Option[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  loading?: boolean;
  required?: boolean;
  className?: string;
  maxSelected?: number;
  applyText?: string;
  cancelText?: string;
}

export default function UserMultiSelect({
  value,
  onChange,
  placeholder = "Nhập",
  label,
  error,
  disabled = false,
  loading = false,
  required = false,
  className,
  applyText = "Apply",
  cancelText = "Cancel",
}: MultiSelectWithConfirmProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const refSearchOption = React.useRef<HTMLDivElement>(null);

  const [isOpenOptionSearch, setIsOpenOptionSearch] = React.useState(false);
  const { larger } = useResponsive();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [tempValue, setTempValue] = React.useState<Option[]>(value);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const clearValue = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange([]);
    setIsOpen(false);
  };

  const handleOnChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleCancel = () => {
    setTempValue(value);
    setSearchQuery("");
    setIsOpen(false);
  };

  const handleRemove = (optionValue: string) => {
    setTempValue(tempValue.filter((v) => v.value !== optionValue));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && searchQuery === "" && tempValue.length > 0) {
      handleRemove(tempValue[tempValue.length - 1].value);
    }
  };

  React.useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  React.useEffect(() => {
    setTempValue(value);
  }, [value]);
  const handleClickOutside = () => {
    setIsOpenOptionSearch(false);
  };
  useClickOutside(refSearchOption, handleClickOutside);

  return (
    <div className={cn("relative w-full", className)}>
      {label && (
        <label className="block text-sm font-medium text-text-secondary mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div
        className={cn(
          "relative w-full  transition-colors input flex items-center cursor-pointer",
          error && "border-red-500 focus-within:ring-red-500",
          disabled && "opacity-50 cursor-not-allowed bg-gray-50",
          loading && "bg-gray-50",
          isOpen && "border-primary-500",
        )}
        onClick={() => setIsOpen(true)}
      >
        <div className="flex flex-wrap gap-1">
          {tempValue?.slice(0, larger.md ? 2 : 1)?.map((option) => (
            <div
              key={option.value}
              className="flex items-center gap-1 rounded bg-[#F5F5F5] px-2 py-0.5 hover:bg-opacity-85"
              onClick={(e) => e.stopPropagation()}
            >
              {option.label}
              <button
                type="button"
                onClick={() => handleRemove(option.value)}
                className="hover:text-primary-900 focus:outline-none focus:ring-1 focus:ring-primary-500 rounded-sm"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={handleOnChangeSearch}
          onKeyDown={handleKeyDown}
          placeholder={tempValue.length === 0 ? placeholder : ""}
          className="flex-1 bg-transparent outline-none placeholder:text-text-muted min-w-[80px]"
          disabled={disabled || loading}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-x-1 ">
          {tempValue?.length > 2 ? (
            <span className="bg-[#C0802B] text-white h-[25px] min-w-[25px] rounded-full flex justify-center items-center p-0.5 text-xs">
              {tempValue?.length}
            </span>
          ) : null}
          {tempValue?.length > 0 && (
            <button
              type="button"
              disabled={disabled || loading}
              className="rounded-sm"
              onClick={clearValue}
            >
              <X
                className={cn(
                  "h-4 w-4 text-text-muted transition-transform duration-200",
                )}
              />
            </button>
          )}

          <div className="w-[1px] h-full min-h-6 bg-[#D3D3D3]"></div>
          <button
            type="button"
            disabled={disabled || loading}
            className="focus:ring-2 focus:outline-none  focus:ring-primary-500 rounded-sm"
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(!isOpen);
            }}
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 text-text-muted transition-transform duration-200",
                isOpen && "rotate-180",
              )}
            />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full rounded-md border border-gray-200 bg-white text-sm shadow-lg">
          <div className="p-3.5 md:p-4">
            <div className="sticky top-0 z-10">
              <div className="relative" ref={refSearchOption}>
                <Input
                  prefix={<Search className="h-4 w-4 text-text-muted" />}
                  placeholder="Tìm kiếm"
                  onChange={handleOnChangeSearch}
                  onClick={() => setIsOpenOptionSearch(true)}
                  type="text"
                  value={searchQuery}
                />
                {isOpenOptionSearch && (
                  <div className="absolute z-[60] mt-1 w-full rounded border  bg-white shadow-lg">
                    <button
                      type="button"
                      // onClick={() => handleSelect(option.value)}
                      // disabled={
                      //   option.disabled ||
                      //   (tempValue.length >= maxSelected &&
                      //     !tempValue.includes(option.value))
                      // }
                      className={cn(
                        "flex w-full items-center gap-2 px-2 py-1.5 text-left hover:bg-gray-50 focus:outline-none focus:bg-gray-50",
                        // option.disabled && "cursor-not-allowed opacity-50",
                        // tempValue.includes(option.value) && "bg-primary-50",
                      )}
                    >
                      <Avatar size={32} src="" />
                      User list
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <ScrollBar autoHeight autoHeightMax={320}>
            <div className="max-h-80 px-3.5 md:px-4 mb-4">
              {tempValue?.length === 0 ? (
                <div className="text-text-muted text-center">
                  Không có dữ liệu!
                </div>
              ) : larger.md ? (
                <div className="border rounded">
                  <table className="table border-none rounded">
                    <thead className="sticky top-0 rounded-t">
                      <tr>
                        <th scope="col" className="w-1/4">
                          Mã AD
                        </th>
                        <th scope="col" className="w-2/5">
                          Mã AD
                        </th>
                        <th scope="col" className="">
                          Thao tác
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {tempValue?.map((item) => {
                        return (
                          <tr key={item.id} className="">
                            <td>{item.id}</td>
                            <td>{item.label}</td>
                            <td>
                              <button onClick={() => handleRemove(item.value)}>
                                <ActionXIcon width={14} strokeWidth={1} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="flex flex-col">
                  {tempValue?.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center py-2.5 border-t"
                    >
                      <div className="w-4/5">
                        <b>{item.name}</b>
                        <p className="font-light">
                          ({item.role}) {item.label}
                        </p>
                      </div>
                      <div className="flex-1">
                        <button onClick={() => handleRemove(item.value)}>
                          <ActionXIcon width={14} strokeWidth={1} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ScrollBar>
          <div className="flex items-center justify-end gap-2 border-t border-gray-200 p-3.5 md:p-4">
            <CancelBtn
              type="button"
              className="w-28"
              title={cancelText}
              onClick={handleCancel}
            />
            <ApplyBtn type="button" className="w-28" title={applyText} />
          </div>
        </div>
      )}

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
