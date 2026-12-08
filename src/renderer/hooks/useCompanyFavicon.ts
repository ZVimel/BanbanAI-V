import { watch } from "vue";
import { useSettingStore } from "@renderer/stores";

const DEFAULT_FAVICON = "/favicon.ico";
const COMPANY_FAVICON_CACHE_KEY = "COMPANY_FAVICON_CACHE";

const readCachedFavicon = () => {
  try {
    return localStorage.getItem(COMPANY_FAVICON_CACHE_KEY) || "";
  } catch {
    return "";
  }
};

const cacheFavicon = (href: string) => {
  try {
    if (href) {
      localStorage.setItem(COMPANY_FAVICON_CACHE_KEY, href);
    } else {
      localStorage.removeItem(COMPANY_FAVICON_CACHE_KEY);
    }
  } catch {
    // localStorage 不可用或超出配额时忽略，不影响当前页面展示。
  }
};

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
 * 页面首次加载时 index.html 会先用本地缓存设置 favicon，避免刷新时先闪默认图标。
 */
export const useCompanyFavicon = () => {
  const settingState = useSettingStore();
  let logoResolved = false;

  const cachedFavicon = readCachedFavicon();
  const initialFavicon = settingState.companyLogo || cachedFavicon;
  applyFavicon(initialFavicon || DEFAULT_FAVICON);
  if (initialFavicon) {
    cacheFavicon(initialFavicon);
  }

  const applyAndCache = (logo: string) => {
    const normalizedLogo = String(logo || "");
    applyFavicon(normalizedLogo || DEFAULT_FAVICON);
    cacheFavicon(normalizedLogo);
  };

  watch(
    () => settingState.companyLogo,
    (logo) => {
      // 首次加载时 store 里的 Logo 可能还没请求回来，先保留缓存图标，
      // 等 getCompanyLogo 返回后再决定是否重置。
      if (!logo && !logoResolved) {
        return;
      }
      logoResolved = true;
      applyAndCache(logo);
    },
  );

  void settingState.getCompanyLogo().then((logo) => {
    logoResolved = true;
    applyAndCache(typeof logo === "string" ? logo : "");
  }).catch(() => undefined);
};
