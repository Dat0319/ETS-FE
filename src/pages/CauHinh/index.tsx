import Button from "@/components/design/Button/Button";
import Input from "@/components/design/Input";
import { Loading } from "@/components/shared";
import ApplyBtn from "@/components/shared/ApplyBtn";
import InputFile from "@/components/shared/InputFile";
import { CONSTANTS } from "@/constants";
import {
  useMasterDataConfig,
  useUpdateMasterDataConfig,
} from "@/hooks/data/useMasterData";
import {
  masterDataMass,
  masterDataMassId,
  masterDataTemplate,
} from "@/services/masterData.service";
import { ConfigItem, useMasterDataStore } from "@/store/useMasterDataStore";
import { downloadFile } from "@/utils/common";
import { Download } from "lucide-react";
import { useEffect } from "react";
import toast from "react-hot-toast";
import s from "./style.module.css";
const CauHinh = () => {
  const { configs, setConfigs, setLoading } = useMasterDataStore();
  const { data, isLoading } = useMasterDataConfig();
  const mutation = useUpdateMasterDataConfig();

  useEffect(() => {
    if (data) {
      setConfigs(data);
    }
  }, [data]);

  const handleFindValByKey = (key: string) => {
    return !!key
      ? configs.find((ele: ConfigItem) => ele.key === key)?.value
      : "";
  };

  const handleChangeValByKey = (
    e: React.ChangeEvent<HTMLInputElement>,
    key: string,
  ) => {
    let val: ConfigItem = configs.find(
      (ele: ConfigItem) => ele.key === key,
    ) as ConfigItem;
    if (!val) {
      toast.error("Cập nhật dữ liệu không thành công!");
    }
    val.value = e.target.value;
    setConfigs(configs);
  };

  const handleApply = async (key: string) => {
    try {
      let val: ConfigItem = configs.find(
        (ele: ConfigItem) => ele.key === key,
      ) as ConfigItem;
      const res = await mutation.mutateAsync([val]);
      setConfigs(res);

      toast.success("Cập nhật dữ liệu thành công!");
    } catch (err) {
      toast.error("Cập nhật dữ liệu không thành công!");
    }
  };

  const handleDownloadTemplate = async () => {
    try {
      const res = await masterDataTemplate({});
      if (!!res) {
        const fileArr = res?.data.split("/"),
          name = fileArr[fileArr.length - 1];
        downloadFile(res?.data as string, name?.replace(/%20/gim, " "), true);
      }
    } catch (err) {
      toast.error("Download fail");
    }
  };

  const handleExport = async () => {
    try {
      setLoading(true);
      const res = await masterDataMass({}),
        data = res?.data?.data;

      if (data) {
        return downloadLogFile(data, `ETS_MASTER_DATA.xlsx`);
      }
    } catch (err) {
      toast.error(`Xuất Danh sách phản hồi khảo sát không thành công!`);
    }
    setLoading(false);
  };

  const downloadLogFile = async (
    id: number,
    fileName: string,
    countError: number = 0,
  ): Promise<void> => {
    try {
      // download with long polling skill chiendv4
      let res = await masterDataMassId(id, {});

      if (res?.data) {
        const { data, result } = res.data;

        if (result.code === 200 && !!data) {
          setLoading(false);
          toast.success(`Xuất Danh sách phản hồi khảo sát thành công!`);

          downloadFile(data, fileName, true);
        }

        if (Number(result.code) === 1) {
          setLoading(false);
          toast.error(`Xuất Danh sách phản hồi khảo sát không thành công!`);
        }

        await new Promise((resolve) => setTimeout(resolve, 3000));
        await downloadLogFile(id, fileName);
      }
    } catch (error) {
      if (countError <= 3) {
        await new Promise((resolve) => setTimeout(resolve, 3000));
        return await downloadLogFile(id, fileName, countError + 1);
      }

      setLoading(false);
      toast.error("Đã có lỗi xảy ra. Xin vui lòng thử lại !");
    }
  };

  return (
    <div className={s.root}>
      <div className="box box-pacing">
        <h5 className="uppercase font-bold text-base mb-3.5">Cấu hình chung</h5>
        <div className="flex flex-col md:flex-row md:items-end gap-x-5 gap-y-4 ">
          <div className="form-group flex-1">
            <label htmlFor="">Tải về tệp tin mẫu</label>
            <Button
              status="default"
              leftIcon={<Download width={16} strokeWidth={1} />}
              onClick={handleDownloadTemplate}
            >
              Tải về
            </Button>
          </div>

          <div className="form-group flex-1">
            <label htmlFor="">Tải lên tệp tin</label>
            <InputFile />
          </div>
          <ApplyBtn className="w-full md:w-44" onClick={handleExport} />
        </div>

        {/* <h5 className="uppercase font-bold text-base mb-3.5">
          TẢI LÊN TIẾN ĐỘ CHI
        </h5>
        <div className="flex flex-col md:flex-row md:items-end gap-x-5 gap-y-4 ">
          <div className="form-group flex-1">
            <label htmlFor="">Tải về tệp tin mẫu</label>
            <Button
              status="default"
              leftIcon={<Download width={16} strokeWidth={1} />}
            >
              Tải về
            </Button>
          </div>

          <div className="form-group flex-1">
            <label htmlFor="">Tải lên tệp tin</label>
            <InputFile />
          </div>
          <ApplyBtn className="w-full md:w-44" />
        </div>
        <hr className="hr my-5" />
        <h5 className="uppercase font-bold text-base mb-3.5">
          TẢI LÊN TIẾN ĐỘ THU
        </h5>
        <div className="flex flex-col md:flex-row md:items-end gap-x-5 gap-y-4 ">
          <div className="form-group flex-1">
            <label htmlFor="">Tải về tệp tin mẫu</label>
            <Button
              status="default"
              leftIcon={<Download width={16} strokeWidth={1} />}
            >
              Tải về
            </Button>
          </div>

          <div className="form-group flex-1">
            <label htmlFor="">Tải lên tệp tin</label>
            <InputFile />
          </div>
          <ApplyBtn className="w-full md:w-44" />
        </div> */}
      </div>

      <div className="box mt-4 box-pacing">
        <h5 className="uppercase font-bold text-base mb-3.5">
          CẤU HÌNH THỜI GIAN THANH TOÁN CHI
        </h5>
        <div className="flex flex-col md:flex-row md:items-end gap-x-5 gap-y-4 ">
          <div className="form-group w-ull md:w-96">
            <label htmlFor="">Thời gian</label>
            <Input
              value={handleFindValByKey(CONSTANTS.CONFIGS.EXPENSE_TIME)}
              onChange={(e) =>
                handleChangeValByKey(e, CONSTANTS.CONFIGS.EXPENSE_TIME)
              }
              suffix="Ngày"
              placeholder="Nhập"
            />
          </div>

          <ApplyBtn
            onClick={() => handleApply(CONSTANTS.CONFIGS.EXPENSE_TIME)}
            className="w-full md:w-44"
          />
        </div>

        <hr className="hr my-5" />

        <h5 className="uppercase font-bold text-base mb-3.5">
          CẤU HÌNH THỜI GIAN THANH TOÁN THU
        </h5>
        <div className="flex flex-col md:flex-row md:items-end gap-x-5 gap-y-4 ">
          <div className="form-group w-ull md:w-96">
            <label htmlFor="">Thời gian</label>
            <Input
              value={handleFindValByKey(CONSTANTS.CONFIGS.REVENUE_TIME)}
              onChange={(e) =>
                handleChangeValByKey(e, CONSTANTS.CONFIGS.REVENUE_TIME)
              }
              suffix="Ngày"
              placeholder="Nhập"
            />
          </div>

          <ApplyBtn
            onClick={() => handleApply(CONSTANTS.CONFIGS.REVENUE_TIME)}
            className="w-full md:w-44"
          />
        </div>
      </div>
      <Loading loading={isLoading} className="min-h-screen" />
    </div>
  );
};

export default CauHinh;
