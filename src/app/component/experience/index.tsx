import Image from "next/image";
import { useTranslations } from "next-intl";
import { Chip } from "@heroui/react";

interface IExperienceProps {
  className?: string;
}

// 按时间倒序排列；icon 为 iconfont 的图标名，或 public 下的图片路径
const EXPERIENCES = [
  { key: "xiaomi", icon: "/xiaomi.svg" },
  { key: "bytedance", icon: "byte" },
  { key: "shopee", icon: "shopee" },
] as const;

const CompanyIcon = ({ icon }: { icon: string }) =>
  icon.startsWith("/") ? (
    <Image src={icon} alt="" width={20} height={20} />
  ) : (
    <svg className="icon text-xl" aria-hidden="true">
      <use href={`#icon-${icon}`} />
    </svg>
  );

const Experience = (props: IExperienceProps) => {
  const { className } = props;

  const t = useTranslations("experience");

  return (
    <div className={className}>
      <div className={"flex items-center text-lg font-bold mb-2"}>
        {t("title")}
      </div>
      <div className="[&>:not(:first-child)]:mt-3">
        {EXPERIENCES.map(({ key, icon }) => {
          const tags = t.raw(`${key}.tags`) as string[];
          const contents = t.raw(`${key}.contents`) as string[];
          return (
            <div key={key}>
              <div className={"flex items-center pl-1"}>
                <CompanyIcon icon={icon} />
                {/* 窄屏时职位独占一行，公司和时间排在第二行 */}
                <div className="flex-1 ml-4 flex flex-wrap items-center justify-between gap-x-4 wide:flex-nowrap">
                  <p className="font-bold text-base w-full wide:w-auto">
                    {t(`${key}.position`)}
                  </p>
                  <p className="text-sm">
                    {t(`${key}.company`)} · {t(`${key}.department`)}
                  </p>
                  <p className={"text-sm text-gray-500"}>{t(`${key}.time`)}</p>
                </div>
              </div>
              <div className="my-2 flex flex-wrap gap-2 wide:gap-4">
                {tags.map((name) => (
                  <Chip key={name} size="sm">
                    {name}
                  </Chip>
                ))}
              </div>
              <ul className={"list-disc text-sm ps-4"}>
                {contents.map((description) => (
                  <li className={"mt-1"} key={description}>
                    {description}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Experience;
