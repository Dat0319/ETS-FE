import ApplyBtn from "@/components/shared/ApplyBtn";
import CancelBtn from "@/components/shared/CancelBtn";
import { cn } from "@/utils/cn";
import { Check, ChevronDown, Search, X } from "lucide-react";
import * as React from "react";

interface Option {
  value: string;
  label: string;
  disabled?: boolean;
}

interface MultiSelectWithConfirmProps {
  value: string[];
  onChange: (value: string[]) => void;
  options: Option[];
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  loading?: boolean;
  required?: boolean;
  className?: string;
  maxSelected?: number;
  searchable?: boolean;
  applyText?: string;
  cancelText?: string;
}

export function MultiSelectWithConfirm({
  value,
  onChange,
  options,
  placeholder = "Chọn",
  label,
  error,
  disabled = false,
  loading = false,
  required = false,
  className,
  maxSelected = 999999999999999,
  searchable = true,
  applyText = "Apply",
  cancelText = "Cancel",
}: MultiSelectWithConfirmProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [tempValue, setTempValue] = React.useState<string[]>(value);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const selectedOptions = options.filter((option) =>
    tempValue.includes(option.value),
  );
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSelect = (optionValue: string) => {
    if (tempValue.includes(optionValue)) {
      setTempValue(tempValue.filter((v) => v !== optionValue));
    } else if (tempValue.length < maxSelected) {
      setTempValue([...tempValue, optionValue]);
    }
  };

  const handleRemove = (optionValue: string) => {
    setTempValue(tempValue.filter((v) => v !== optionValue));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && searchQuery === "" && tempValue.length > 0) {
      handleRemove(tempValue[tempValue.length - 1]);
    }
  };

  const handleApply = () => {
    onChange(tempValue);
    setIsOpen(false);
  };

  const clearValue = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange([]);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempValue(value);
    setSearchQuery("");
    setIsOpen(false);
  };

  React.useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  React.useEffect(() => {
    setTempValue(value);
  }, [value]);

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
        onClick={() => setIsOpen((val) => !val)}
      >
        <div className="flex flex-wrap gap-1">
          {selectedOptions?.length === 0 && (
            <span className="placeholder">{placeholder}</span>
          )}
          {selectedOptions?.slice(0, 2)?.map((option) => (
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
          {searchable && (
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={tempValue.length === 0 ? placeholder : ""}
              className="flex-1 bg-transparent outline-none placeholder:text-text-muted min-w-[120px]"
              disabled={disabled || loading}
            />
          )}
        </div>
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-x-1 ">
          {selectedOptions?.length > 2 ? (
            <span className="bg-[#C0802B] text-white h-[25px] min-w-[25px] rounded-full flex justify-center items-center p-0.5 text-xs">
              {selectedOptions?.length}
            </span>
          ) : null}
          {selectedOptions?.length > 0 && (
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
        <div className="absolute z-40 mt-1 w-full rounded-md border border-gray-200 bg-white py-1 text-sm shadow-lg">
          {searchable && (
            <div className="sticky top-0 flex items-center gap-2 bg-white px-2 py-1.5 border-b border-gray-100">
              <Search className="h-4 w-4 text-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full bg-transparent outline-none placeholder:text-text-muted"
              />
            </div>
          )}
          <div className="max-h-60 overflow-auto">
            {filteredOptions.length === 0 ? (
              <div className="px-2 py-1.5 text-text-muted">
                No options found
              </div>
            ) : (
              filteredOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  disabled={
                    option.disabled ||
                    (tempValue.length >= maxSelected &&
                      !tempValue.includes(option.value))
                  }
                  className={cn(
                    "flex w-full items-center gap-2 px-2 py-1.5 text-left hover:bg-gray-50 focus:outline-none focus:bg-gray-50",
                    option.disabled && "cursor-not-allowed opacity-50",
                    // tempValue.includes(option.value) && "bg-primary-50",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 items-center justify-center rounded-sm border transition-colors",
                      tempValue.includes(option.value)
                        ? "border-blue-500 bg-blue-500"
                        : "border-[#707070]",
                    )}
                  >
                    {tempValue.includes(option.value) && (
                      <Check className="h-3 w-3 text-white" />
                    )}
                  </div>
                  {option.label}
                </button>
              ))
            )}
          </div>
          <div className="flex items-center justify-end gap-2 border-t border-gray-200 p-3.5 md:p-4">
            <CancelBtn
              type="button"
              className="w-28"
              title={cancelText}
              onClick={handleCancel}
            />
            <ApplyBtn
              type="button"
              className="w-28"
              title={applyText}
              onClick={handleApply}
            />
          </div>
        </div>
      )}

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
