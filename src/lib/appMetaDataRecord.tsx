import { ComponentType } from "react";

export type AppMetaData = {
  id: string;
  name: string;
  title: string;
  description: string;
  enabled: boolean;
  componentPath: () => Promise<{ default: ComponentType<any> }>
};

export const appMetaDataRecord: Record<string, AppMetaData> = {
  app1: {
    id: "app1",
    name: "App1",
    title: "データ検索・詳細表示",
    description:
      "https://jsonplaceholder.typicode.com/usersから取得したデータの表示、詳細ページへの遷移、検索等をするアプリケーション",
    enabled: true,
    componentPath: () => import("@/components/application/app1/App"),
  }
};

//トップページ・画面一覧用のリスト
export const enabledAppList: AppMetaData[] = Object.values(appMetaDataRecord).filter(app => app.enabled);

//generateStaticParams()用のリスト
export const enabledAppIds = enabledAppList.map((id) => ({ app: id.id }));