"use client";
import Profile from "@/app/component/profile";
import Education from "@/app/component/education";
import Skill from "@/app/component/skill";
import Experience from "@/app/component/experience";
import Basic from "@/app/component/basic";
import { IconLanguage } from "@tabler/icons-react";
import { Button, Dropdown, Label } from "@heroui/react";
import { setUserLocale } from "@/services/locale";
import { Locale } from "@/i18n/config";
import { useLocale } from "next-intl";

export default function Home() {
  const locale = useLocale();
  console.log(locale);
  return (
    <main className="relative mx-auto w-full max-w-[794px] px-2 wide:px-0 text-[color:#454d64]">
      <Dropdown>
        <Button
          className="absolute top-2 right-2 print:hidden"
          aria-label="Language"
          isIconOnly
          variant="ghost"
        >
          <IconLanguage />
        </Button>
        <Dropdown.Popover placement="bottom end">
          <Dropdown.Menu
            aria-label="Language"
            selectedKeys={[locale]}
            selectionMode="single"
            onAction={(key) => setUserLocale(key as Locale)}
          >
            <Dropdown.Item id="zh" textValue="中文">
              <Label>中文</Label>
              <Dropdown.ItemIndicator />
            </Dropdown.Item>
            <Dropdown.Item id="en" textValue="English">
              <Label>English</Label>
              <Dropdown.ItemIndicator />
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
      <Basic className={"p-2"} />
      <Profile className={"p-2"} />
      <Education className={"p-2"} />
      <Experience className={"p-2"} />
      <Skill className={"p-2"} />
    </main>
  );
}
