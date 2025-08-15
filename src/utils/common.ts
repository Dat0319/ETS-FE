import { format } from "date-fns";
import { saveAs } from "file-saver";
import { isEmpty } from "lodash";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function arrayIndexOf(one: any, ofTarget: any) {
  if (Array.isArray(ofTarget)) {
    return ofTarget.indexOf(one) >= 0;
  }
  return one === ofTarget;
}

export const formatStringByMuleValue = (val: string) => {
  return !!val && !["#", "null"].includes(val) ? val?.toString()?.trim() : "";
};

export const parseJsonToFormData = (
  json: {
    [key: string]: any;
  } = {},
  isLog: boolean = false,
) => {
  const formData = new FormData(),
    keys = Object.keys(json);
  if (isEmpty(json)) return formData;

  for (let i = 0; i < keys.length; i++) {
    const value = json[keys[i]];
    if ((!!value && value !== "[]") || [0, false].includes(value)) {
      formData.append(keys[i].toString(), value);
    } else {
      formData.append(keys[i].toString(), "");
    }
  }

  if (isLog) {
    // eslint-disable-next-line no-restricted-syntax
    for (const key of formData.keys()) {
      console.log(`${key} : ${formData.get(key)}`);
    }
  }

  return formData;
};

export function numberWithCommas(x: number) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export const removeAccents = (value: string) => {
  if (!value) return "";

  const accentsMap = [
    "aàảãáạăằẳẵắặâầẩẫấậ",
    "AÀẢÃÁẠĂẰẲẴẮẶÂẦẨẪẤẬ",
    "dđ",
    "DĐ",
    "eèẻẽéẹêềểễếệ",
    "EÈẺẼÉẸÊỀỂỄẾỆ",
    "iìỉĩíị",
    "IÌỈĨÍỊ",
    "oòỏõóọôồổỗốộơờởỡớợ",
    "OÒỎÕÓỌÔỒỔỖỐỘƠỜỞỠỚỢ",
    "uùủũúụưừửữứự",
    "UÙỦŨÚỤƯỪỬỮỨỰ",
    "yỳỷỹýỵ",
    "YỲỶỸÝỴ",
  ];

  for (let i = 0; i < accentsMap.length; i++) {
    value = value.replace(
      new RegExp(`[${accentsMap[i].substr(1)}]`, "g"),
      accentsMap[i][0],
    );
  }

  return value;
};

// downloadFile(res, `Danh_sach_gia_han_dich_vu.xlsx`, true);
export const downloadFile = (
  blob: Blob | string,
  fileName: string,
  isSaver: boolean = false,
) => {
  if (isSaver) {
    const [name, fileType] = fileName.split(".");
    saveAs(
      blob,
      `${name}_${format(new Date(), "DD-MM-YYYY_hhmmss")}.${fileType}`,
    );
  } else {
    const url =
        typeof blob === "string" ? blob : window.URL.createObjectURL(blob),
      link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", `${fileName}`);
    document.body.appendChild(link);
    link.click();
    link.parentNode?.removeChild(link);
  }
};
