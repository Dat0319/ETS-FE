const PheDuyetDetail = () => {
  return (
    <div className="box">
      <div className="box-pacing flex items-center">
        <span className="text-[#FF0000] w-3/5">
          Lưu ý: Với những yêu cầu không được phê duyệt trạng thái mặc định là
          từ chối
        </span>
        <span className="text-left">
          Đã lựa chọn: <b>5</b>
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th className="w-10">
                <input type="checkbox" />
              </th>
              <th className="w-10">#</th>
              <th className="min-w-48">Loại chi phí</th>
              <th className="min-w-32">Loại chi phí con</th>
              <th className="min-w-52">Khối</th>
              <th className="min-w-52">Toàn khoản chi</th>
              <th className="min-w-44">Diễn giải khoản chi</th>
              <th className="min-w-30">Nhà cung cấp</th>
              <th className="min-w-28">Giá thị tổng</th>
              <th className="min-w-24">Giá thị chi</th>
              <th className="min-w-30">Ngày phát sinh</th>
              <th className="min-w-24">Ngày kí HĐ</th>
              <th className="min-w-36">Thời hạn bàn giao</th>
              <th className="min-w-44">Thời hạn nghiệm thu</th>
              <th className="min-w-48">Thời hạn nhận đủ hồ sơ</th>
              <th className="min-w-40">Thời hạn thanh toán</th>
              <th className="min-w-40">Bắt buộc thanh toán</th>
              <th className="min-w-32">thạng thái</th>
              <th className="min-w-32">Lý do từ chối</th>
            </tr>
          </thead>
        </table>
      </div>
    </div>
  );
};

export default PheDuyetDetail;
