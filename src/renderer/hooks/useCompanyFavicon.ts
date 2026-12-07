import { watch } from "vue";
import { useSettingStore } from "@renderer/stores";

const DEFAULT_FAVICON = "/favicon.ico";

const applyFavicon = (href: string) => {
  if (typeof document === "undefined") {
    return;
  }
  let favicon = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement("link");
    favicon.rel = "icon";
    document.head.appendChild(favicon);
  }
  favicon.href = href || DEFAULT_FAVICON;
};

/**
 * 让整站的 favicon 跟随企业 Logo 设置。
 * Logo 是全局偏好，不随登录账号清空，因此登录、工作台、应用页都会保持一致。
 */
export const useCompanyFavicon = () => {
  const settingState = useSettingStore();

  watch(
    () => settingState.companyLogo,
    (logo) => {
      applyFavicon(logo || DEFAULT_FAVICON);
    },
    { immediate: true },
  );

  void settingState.getCompanyLogo().catch(() => undefined);
};
