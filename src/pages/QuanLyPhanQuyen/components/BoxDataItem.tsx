const BoxDataItem = () => {
  return (
    <div className="box">
      <div className="rounded-t bg-[#E5E7EB] box-pacing">
        <div className="flex justify-between items-center text-[#2160A8]">
          <div className="flex items-center">
            <input
              id="checkbox-table-search-1"
              type="checkbox"
              className="w-4 h-4 p-0"
            />
            <label
              htmlFor="checkbox-table-search-1"
              className="ml-2 text-[#2160A8] font-bold"
            >
              STT
            </label>
          </div>

          <span>1</span>
        </div>
      </div>
      <div className="box-pacing">
        <div className="flex flex-col gap-y-4">
          <div className="flex justify-between items-start">
            <label
              htmlFor="input-table-search-1"
              className="w-18 text-[#707070]"
            >
              Phân quyền
            </label>

            <p className="flex-1 text-right">[Thu] Ngân sách - BP Chuyên môn</p>
          </div>

          <div className="flex justify-between items-start">
            <label
              htmlFor="input-table-search-1"
              className="w-18 text-[#707070]"
            >
              Họ và tên
            </label>

            <p className="flex-1 text-right">[Thu] Ngân sách - BP Chuyên môn</p>
          </div>
          <div className="flex justify-between items-start">
            <label
              htmlFor="input-table-search-1"
              className="w-18 text-[#707070]"
            >
              Mã AD
            </label>

            <p className="flex-1 text-right">[Thu] Ngân sách - BP Chuyên môn</p>
          </div>
          <div className="flex justify-between items-start">
            <label
              htmlFor="input-table-search-1"
              className="w-18 text-[#707070]"
            >
              Chức danh
            </label>

            <p className="flex-1 text-right">[Thu] Ngân sách - BP Chuyên môn</p>
          </div>
          <div className="flex justify-between items-start">
            <label
              htmlFor="input-table-search-1"
              className="w-18 text-[#707070]"
            >
              Ban/Chuối/Khối
            </label>

            <p className="flex-1 text-right">[Thu] Ngân sách - BP Chuyên môn</p>
          </div>
          <div className="flex justify-between items-start">
            <label
              htmlFor="input-table-search-1"
              className="w-18 text-[#707070]"
            >
              Người tạo
            </label>

            <p className="flex-1 text-right">
              [Thu] Ngân sách - BP Chuyên Ngân sách - BP Chuyên mônmôn
            </p>
          </div>
          <div className="flex justify-between items-start">
            <label
              htmlFor="input-table-search-1"
              className="w-18 text-[#707070]"
            >
              Thời gian tạo
            </label>

            <p className="flex-1 text-right">[Thu] Ngân sách - BP Chuyên môn</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoxDataItem;
