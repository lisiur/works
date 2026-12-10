/**
 * GitPeek 应用文案：按语言不同的全部内容归于此处——
 * 应用清单按语言条目（name / tagline / shortName）、导航与页脚、首页（badge 占位 pill /
 * 按语言的 highlight 截图路径）、隐私政策（含更新日期）、支持页。
 * 每种登记语言必须各有一份，键集全等——由 src/i18n/index.ts 的深度校验把关。
 * 文案底稿：GitPeek release-materials 双语 metadata（需求定稿 ISSUE-322，用户已拍板）。
 * 与 FlashNoteCopy 同构，唯一差异：hero badge 位不渲染商店徽章，
 * 改为非链接占位 pill 文案 `badgePill`（GitPeek 上架拿到商店 ID 后另行回填）。
 * 类型在本模块自带定义，不改 flashnote.ts。
 */
export type GitPeekPrivacyBlock =
  | { type: 'p'; text: string }
  | { type: 'list'; items: { strong: string; text: string }[] };

export interface GitPeekCopy {
  /** 应用清单按语言条目：卡片名称与页脚链接 / 卡片一句话简介 / 导航页脚 logo 短名 */
  name: string;
  tagline: string;
  shortName: string;
  /** 内容页导航与页脚（GitPeekLayout 的 5 处文案） */
  nav: { features: string; privacy: string; support: string };
  footer: { support: string; privacy: string };
  home: {
    title: string;
    heroH1: string;
    heroTagline: string;
    /** badge 位：非链接占位 pill（未上架 App Store 时的缺省表述，不指向任何商店链接） */
    badgePill: string;
    featuresLabel: string;
    featuresTitle: string;
    /** 6 条功能卡；模板侧 SVG 数量与其长度断言一致 */
    features: { h3: string; p: string }[];
    /** 高亮区截图按语言不同 */
    highlightH2: string;
    highlightP: string;
    highlightImg: string;
    privacyNoteH2: string;
    privacyNoteP: string;
    privacyNoteHref: string;
    privacyNoteLabel: string;
  };
  privacy: {
    title: string;
    h1: string;
    /** 更新日期格式按语言 */
    date: string;
    /** 列表项 text 含分隔符（zh 全角冒号 / en 冒号空格），渲染为 <strong>x</strong>text */
    sections: { h2: string; blocks: GitPeekPrivacyBlock[] }[];
  };
  support: { title: string; h1: string; subtitle: string; intro: string };
}

export const copy: Record<string, GitPeekCopy> = {
  'zh-CN': {
    name: 'GitPeek',
    tagline: '本地仓库的提交历史浏览器',
    shortName: 'GitPeek',
    nav: { features: '功能特点', privacy: '隐私政策', support: '支持' },
    footer: { support: '支持', privacy: '隐私政策' },
    home: {
      title: 'GitPeek — 本地仓库的提交历史浏览器',
      heroH1: 'GitPeek',
      heroTagline: '本地仓库的提交历史浏览器',
      badgePill: '即将上架 Mac App Store',
      featuresLabel: '功能特点',
      featuresTitle: '本地仓库，随手可查',
      features: [
        { h3: '多仓库侧栏', p: '把常用的本地仓库都添加进来，分支与工作区状态一眼可见。' },
        { h3: '提交历史', p: '按时间线浏览全部提交，作者、时间、哈希一目了然。' },
        { h3: '提交 Diff', p: '逐文件查看每次改动，内联与并排两种对照，增删行清晰标注。' },
        { h3: '语法高亮', p: '按目录树浏览当前文件，Swift、Shell 等常见语言高亮可读。' },
        { h3: '菜单栏常驻', p: '不切窗口，点一下菜单栏图标即可查看各仓库状态与最新提交。' },
        { h3: '只读与安全', p: '对仓库严格只读，全仓零网络请求，数据不离开你的电脑。' },
      ],
      highlightH2: '每一次改动，看得清清楚楚',
      highlightP:
        '逐文件查看每次提交的改动，支持内联与并排两种对照，增删行清晰标注——不开终端、不开重型 IDE，读懂代码是怎么演进的。',
      highlightImg: '/gitpeek/screenshots/mac/zh-CN/02-commit-diff-dark.jpg',
      privacyNoteH2: '你的数据，不出本机',
      privacyNoteP: 'GitPeek 对仓库严格只读，全仓零网络调用，不收集任何数据——所有浏览都发生在你的电脑上。',
      privacyNoteHref: '/zh-CN/gitpeek/privacy.html',
      privacyNoteLabel: '查看隐私政策 →',
    },
    privacy: {
      title: 'GitPeek — 隐私政策',
      h1: '隐私政策',
      date: '更新日期：2026 年 12 月 10 日',
      sections: [
        {
          h2: '信息收集与使用',
          blocks: [
            {
              type: 'p',
              text: 'GitPeek 不收集任何数据。应用不上传、不遥测，也不嵌入任何分析、崩溃收集或追踪组件；你的仓库内容仅在明确选择后于本机只读访问。',
            },
          ],
        },
        {
          h2: '数据存储',
          blocks: [
            {
              type: 'p',
              text: '所有数据都保留在你的电脑上。GitPeek 对你选择的仓库严格只读——绝不改动仓库内容，也不维护任何服务器端数据存储。',
            },
          ],
        },
        {
          h2: '网络与第三方服务',
          blocks: [
            {
              type: 'p',
              text: 'GitPeek 全仓零网络调用：无网络请求、无广告、无追踪，也不依赖任何第三方云服务。',
            },
          ],
        },
        {
          h2: '数据安全',
          blocks: [
            {
              type: 'p',
              text: 'GitPeek 在 macOS App Sandbox 沙盒内运行，仅拥有你主动授予的所选文件夹只读权限；除此之外，应用无法访问你电脑上的其他文件。',
            },
          ],
        },
        {
          h2: '政策变更',
          blocks: [
            {
              type: 'p',
              text: '我们可能不时更新本政策，重大变更将在本页面公示。继续使用 GitPeek 即表示你同意更新后的政策。',
            },
          ],
        },
        {
          h2: '联系我们',
          blocks: [{ type: 'p', text: '如果你对本隐私政策有任何疑问，请通过以下方式联系我们：' }],
        },
      ],
    },
    support: {
      title: 'GitPeek — 支持',
      h1: 'GitPeek',
      subtitle: 'GitPeek · 支持',
      intro: '如在使用中遇到问题或有任何建议，欢迎联系我们：',
    },
  },
  'en-US': {
    name: 'GitPeek',
    tagline: 'Browse local git history fast',
    shortName: 'GitPeek',
    nav: { features: 'Features', privacy: 'Privacy Policy', support: 'Support' },
    footer: { support: 'Support', privacy: 'Privacy Policy' },
    home: {
      title: 'GitPeek — Browse local git history fast',
      heroH1: 'GitPeek',
      heroTagline: 'Browse local git history fast',
      badgePill: 'Coming soon to the Mac App Store',
      featuresLabel: 'Features',
      featuresTitle: 'Your Local Repos, One Click Away',
      features: [
        {
          h3: 'Multi-repo sidebar',
          p: 'Keep all your local repositories in one list, with branch and working-tree status visible at a glance.',
        },
        {
          h3: 'Commit history',
          p: 'Browse every commit on a timeline: author, date, and hash at a glance.',
        },
        {
          h3: 'Commit diffs',
          p: 'Inspect each change file by file, with inline and side-by-side comparison and clear added/removed highlighting.',
        },
        {
          h3: 'Syntax highlighting',
          p: 'Walk the working tree as a directory tree and read Swift, Shell, and other common languages with highlighting.',
        },
        {
          h3: 'Menu bar',
          p: 'Check repository status and the latest commits from the menu bar — no window switching.',
        },
        {
          h3: 'Read-only & private',
          p: 'Strictly read-only, zero network requests — your data never leaves your computer.',
        },
      ],
      highlightH2: 'Every Change, Crystal Clear',
      highlightP:
        'Inspect each commit file by file, inline or side-by-side, with added and removed lines clearly marked — no terminal, no heavy IDE, just the story of your code.',
      highlightImg: '/gitpeek/screenshots/mac/en-US/02-commit-diff-dark.jpg',
      privacyNoteH2: 'Your Data Never Leaves Your Mac',
      privacyNoteP:
        'GitPeek is strictly read-only, makes zero network calls, and collects nothing — browsing happens entirely on your computer.',
      privacyNoteHref: '/en-US/gitpeek/privacy.html',
      privacyNoteLabel: 'View Privacy Policy →',
    },
    privacy: {
      title: 'GitPeek — Privacy Policy',
      h1: 'Privacy Policy',
      date: 'Last updated: December 10, 2026',
      sections: [
        {
          h2: 'Information Collection and Use',
          blocks: [
            {
              type: 'p',
              text: 'GitPeek collects no data. The app has no uploads, no telemetry, and no analytics, crash-reporting, or tracking components. Your repository content is accessed read-only, on your machine, only after you explicitly pick it.',
            },
          ],
        },
        {
          h2: 'Data Storage',
          blocks: [
            {
              type: 'p',
              text: 'Everything stays on your computer. GitPeek is strictly read-only for the repositories you choose — it never writes to your repository and maintains no server-side storage of any kind.',
            },
          ],
        },
        {
          h2: 'Network and Third-Party Services',
          blocks: [
            {
              type: 'p',
              text: 'GitPeek makes zero network calls: no requests, no ads, no tracking, and no reliance on any third-party cloud service.',
            },
          ],
        },
        {
          h2: 'Data Security',
          blocks: [
            {
              type: 'p',
              text: 'GitPeek runs inside the macOS App Sandbox with read-only access to just the folders you grant. Beyond those, the app cannot touch any other file on your computer.',
            },
          ],
        },
        {
          h2: 'Changes to This Policy',
          blocks: [
            {
              type: 'p',
              text: 'We may update this policy from time to time; significant changes will be posted on this page. By continuing to use GitPeek, you agree to the updated policy.',
            },
          ],
        },
        {
          h2: 'Contact Us',
          blocks: [
            { type: 'p', text: 'If you have any questions about this Privacy Policy, please contact us at:' },
          ],
        },
      ],
    },
    support: {
      title: 'GitPeek — Support',
      h1: 'GitPeek',
      subtitle: 'Support',
      intro: 'If you encounter any issues or have suggestions, feel free to reach out:',
    },
  },
};
