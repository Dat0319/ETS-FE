import useResponsive from "@/hooks/useResponsive";
import { cn } from "@/utils/cn";
import { useNavigate } from "react-router-dom";
import FilterBox from "./components/FilterBox";
import s from "./style.module.css";

const PheDuyet = () => {
  const navigate = useNavigate();

  const { larger } = useResponsive();
  const handleOnDoubleClick = (id: string) => {
    navigate(`/phe-duyet/${id}`);
  };
  return (
    <div>
      <FilterBox />
      <h3 className="text-lg font-bold uppercase">QUẢN LÝ YÊU CẦU PHÊ DUYỆT</h3>
      {larger.md ? (
        <div className="box mt-5">
          <table className={cn("table", s.table)}>
            <thead>
              <tr>
                <th className="text-left">#</th>
                <th className="text-left">Tiêu đề</th>
                <th className="text-left">Số lượng</th>
                <th className="text-left">Trạng thái</th>
                <th className="text-left">Thời gian trình phê duyệt</th>
                <th className="text-left">Thời giang phê duyệt</th>
              </tr>
            </thead>
            <tbody>
              {/* Render dữ liệu */}
              {/* Dữ liệu */}
              <tr
                className="row-data"
                onDoubleClick={() => handleOnDoubleClick("1")}
              >
                <td className="text-left">1</td>
                <td className="text-left">Yêu cầu đăng ký tài khoản</td>
                <td className="text-left">1</td>
                <td className="text-left">Ch�� phê duyệt</td>
                <td className="text-left">10/01/2022</td>
                <td className="text-left">11/01/2022</td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default PheDuyet;
