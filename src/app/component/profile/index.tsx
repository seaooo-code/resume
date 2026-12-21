import { useTranslations } from "next-intl";

interface IProfileProps {
  className?: string;
}
export default function Profile(props: IProfileProps) {
  const { className } = props;

  const t = useTranslations("profile");
  const items = t.raw("items") as string[];

  return (
    <div className={className || ""}>
      <div className={"flex items-center text-lg font-bold"}>{t("title")}</div>
      <ul className={"ps-4 list-outside list-disc text-sm"}>
        {items.map((item, index) => (
          <li className={index === 0 ? "mt-2" : "mt-1"} key={item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
