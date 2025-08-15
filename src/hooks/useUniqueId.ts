import { makeid } from "@/utils/stringUtils";
import uniqueId from "lodash/uniqueId";
import { useRef } from "react";

export default function useUniqueId(prefix = "", len = 16) {
  const idRef = useRef<string>();

  if (!idRef.current) {
    idRef.current = `${uniqueId(prefix)}-${makeid(len)}`;
  }

  return idRef.current;
}
