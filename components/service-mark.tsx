import Image from "next/image";
import type { Service } from "@/content/cloud";
import { Icon } from "./icon";

export const ServiceMark = ({ logo, icon, size }: Omit<Service, "name"> & { size: number }) =>
  logo ? (
    <Image src={`/logos/aws-${logo}.svg`} width={size} height={size} alt="" />
  ) : (
    icon && <Icon name={icon} size={size} />
  );
