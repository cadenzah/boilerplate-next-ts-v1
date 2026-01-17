declare namespace NodeJS {
  interface ProcessEnv {
    // .env
    readonly NEXT_PUBLIC_IS_GITHUB_PAGE_DEPLOY: boolean;
    
    // Site Metadata
    readonly NEXT_PUBLIC_TITLE: string;
    readonly NEXT_PUBLIC_PAGE_URL: string;
    readonly NEXT_PUBLIC_REPO_OWNER: string;
    readonly NEXT_PUBLIC_REPO_NAME: string;

    // API Keys
    readonly NEXT_PUBLIC_GA_TRACKING_ID: string;
  }
}

declare module '*.scss' {
  const content: string
  export default content
}
