import * as _ezuikit_control_core from '@ezuikit/control-core';
import { LoggerCls, Services as Services$1, ControlServiceOptions, ControlCoreOptions } from '@ezuikit/control-core';
import EventEmitter from 'eventemitter3';

/**
 * @description 类型定义
 * @author Ezviz-OpenBiz
 * @since 2026-01-19
 */
/**
 * 视频项
 */
interface VideoItem {
    /** 视频ID */
    segId: string;
    /** 视频缩略图URL */
    coverPic: string;
    /** 视频播放URL */
    playUrl: string;
    /** 开始时间 */
    startTime: string;
    /** 结束时间 */
    endTime: string;
    /** 时长（秒） */
    videoLong: number;
    /** 描述 */
    description?: string;
}
/**
 * 重点事件
 */
interface HighlightEvent {
    /** 事件ID */
    eventId: string;
    /** 事件标题 */
    title: string;
    /** 事件描述 */
    description?: string;
    /** 相关视频列表 */
    videos: VideoItem[];
    /** 视频数量 */
    videoCount: number;
}
/**
 * 消息类型
 */
declare enum MessageType {
    /** 用户消息 */
    User = "user",
    /** AI消息 */
    AI = "ai",
    /** 系统消息 */
    System = "system"
}
/**
 * 消息项
 */
interface MessageItem {
    /** 消息ID */
    id: string;
    /** 消息类型 */
    type: MessageType;
    /** 消息内容 */
    content: string;
    /** 时间戳 */
    timestamp: number;
    /** 附加数据（如搜索结果、视频列表等） */
    data?: any;
}

/**
 * @description 服务层类型定义
 * @author Ezviz-OpenBiz
 * @since 2026-01-29
 */
/**
 * 服务配置
 */
interface ServicesOptions {
    /** API 基础路径 */
    baseURL?: string;
    /** 访问令牌 */
    accessToken?: string;
    /** 设备序列号 */
    deviceSerial?: string;
    /** 通道号 */
    channelNo?: number | string;
}
/**
 * 接口响应
 */
interface ApiResponse<T = any> {
    /** 状态码 */
    code: string | number;
    /** 提示信息 */
    msg?: string;
    message?: string;
    /** 数据 */
    data?: T;
}
/**
 * 快捷搜索关键词项
 */
interface SearchKeywordItem {
    /** 序号 */
    sequenceNo: number;
    /** 图标URL */
    iconUrl: string;
    /** 搜索关键词 */
    searchKeyWord: string;
    /** 消息内容 */
    messageContent: string;
}
/**
 * 快捷操作项
 */
interface ActionItem {
    /** 序号 */
    sequenceNo: number;
    /** 操作名称 */
    actionName: string;
    /** 操作类型 */
    actionType: string;
    /** 消息内容 */
    messageContent: string;
    /** 子菜单项；存在且 length > 0 时父按钮显示折叠箭头并向上弹 popover */
    children?: ActionItem[] | null;
    /** 业务侧透传字段（如内置"相关度"用 { n: 50 } 标记选中数值） */
    payload?: Record<string, unknown>;
}
/**
 * AI对话推荐内容数据
 */
interface ChatSuggestedData {
    /** 标题名称 */
    titleName: string;
    /** 标题图标URL */
    titleUrl: string;
    /** 消息内容 */
    messageContent: string;
    /** 快捷搜索关键词列表 */
    searchKeywordList: SearchKeywordItem[];
    /** 快捷操作列表 */
    actionList: ActionItem[];
}

/**
 * @description 国际化入口
 * @author Ezviz-OpenBiz
 * @since 2026-01-19
 */

type Language = 'zh' | 'en';
/**
 * 获取语言包
 * @param lang 语言代码
 * @returns 语言包对象
 */
declare function getLocale(lang?: Language): {
    welcome: {
        title: string;
        subtitle: string;
        description: string;
        exampleQueries: string[];
        disabledTitle: string;
        disabledDescription: string;
    };
    features: {
        title: string;
        basicLabel: string;
        aiLabel: string;
        items: ({
            name: string;
            basic: boolean;
            ai: boolean;
            tag?: undefined;
        } | {
            name: string;
            tag: string;
            basic: boolean;
            ai: boolean;
        })[];
    };
    quickActions: {
        search: {
            label: string;
            message: string;
        };
        summary: {
            label: string;
            message: string;
        };
        highlights: {
            label: string;
            message: string;
        };
        relevance: {
            label: string;
            options: {
                label: string;
                level: number;
            }[];
            labelTpl: string;
        };
    };
    input: {
        placeholder: string;
        send: string;
    };
    searchResult: {
        found: string;
        viewAll: string;
        noResult: string;
    };
    summary: {
        title: string;
        timeRange: string;
        highlights: string;
        more: string;
    };
    error: {
        network: string;
        permission: string;
        unknown: string;
    };
    disclaimer: string;
    buttons: {
        close: string;
        back: string;
        confirm: string;
        cancel: string;
        upgrade: string;
        upgradeHint: string;
    };
} | {
    welcome: {
        title: string;
        subtitle: string;
        description: string;
        exampleQueries: string[];
        disabledTitle: string;
        disabledDescription: string;
    };
    features: {
        title: string;
        basicLabel: string;
        aiLabel: string;
        items: ({
            name: string;
            basic: boolean;
            ai: boolean;
            tag?: undefined;
        } | {
            name: string;
            tag: string;
            basic: boolean;
            ai: boolean;
        })[];
    };
    quickActions: {
        search: {
            label: string;
            message: string;
        };
        summary: {
            label: string;
            message: string;
        };
        highlights: {
            label: string;
            message: string;
        };
        relevance: {
            label: string;
            options: {
                label: string;
                level: number;
            }[];
            labelTpl: string;
        };
    };
    input: {
        placeholder: string;
        send: string;
    };
    searchResult: {
        found: string;
        viewAll: string;
        noResult: string;
    };
    summary: {
        title: string;
        timeRange: string;
        highlights: string;
        more: string;
    };
    error: {
        network: string;
        permission: string;
        unknown: string;
    };
    disclaimer: string;
    buttons: {
        close: string;
        back: string;
        confirm: string;
        cancel: string;
        upgrade: string;
        upgradeHint: string;
    };
};

/**
 * @description AI对话UI控制器
 * @author Ezviz-OpenBiz
 * @since 2026-01-19
 */

/**
 * UI配置选项
 */
interface AIChatUIOptions {
    /** 语言 */
    language: 'zh' | 'en';
    /** 是否移动端 */
    isMobile: boolean;
    /** AI云存储是否已开通 */
    isAICloudEnabled: boolean;
    /** 关闭回调 */
    onClose: () => void;
    /** 发送消息回调 */
    onSendMessage: (message: string) => void;
    /** 快捷操作回调 */
    onQuickAction: (actionType: string, messageContent?: string) => void;
    /** 视频播放回调 */
    onVideoPlay: (video: VideoItem) => void;
    /** 查看全部回调 */
    onViewAll: (videos: VideoItem[]) => void;
    /** 相关度等级切换回调 */
    onRelevanceLevelChange: (level: number) => void;
    /** 升级服务回调（可选） */
    onUpgradeService?: () => void;
    /** 日志实例（由 AIChat 传入，上下文 AIChat），缺省时内部创建 */
    logger?: LoggerCls;
    /** 当前语言的文案（由 AIChat 基于 ControlCore 传入，含宿主的 locales / i18n），缺省时按 `language` 取内置文案 */
    locale?: ReturnType<typeof getLocale>;
}
/**
 * AI对话UI控制器类
 */
declare class AIChatUI {
    private container;
    private options;
    private rootElement;
    private messageContainer;
    private inputElement;
    private currentView;
    private locale;
    private loadingElement;
    private chatSuggestedData;
    private welcomeExamplesContainer;
    private quickActionsContainer;
    /** 当前打开的 quickAction popover（DOM + 父按钮）；同时只允许一个 */
    private _activePopover;
    /** quickActions 横滚状态更新函数（绑定 ResizeObserver / scroll） */
    private _quickActionsScrollUpdate;
    /** quickActions 容器的 ResizeObserver */
    private _quickActionsResizeObserver;
    /** 当前处于"播放中"态的视频卡（互斥用） */
    private _currentPlayingCard;
    /** 当前相关度等级（UI 层跟踪，用于 popover 高亮选中项） */
    private _currentRelevanceLevel;
    /** 日志实例（上下文 AIChat） */
    private readonly logger;
    /**
     * 构造函数
     * @param container 容器元素（用于位置参考）
     * @param options 配置选项
     */
    constructor(container: string | HTMLElement, options: AIChatUIOptions);
    /**
     * 创建UI结构
     */
    private createUI;
    /**
     * 创建欢迎界面
     */
    private createWelcomeView;
    /**
     * 创建对话界面
     */
    private createChatView;
    /**
     * 创建底部操作栏
     */
    private createFooter;
    /**
     * 创建一个 quickAction 按钮（父或叶子通用）
     * @param item ActionItem
     * @returns 按钮 DOM
     */
    private _createQuickActionButton;
    /**
     * 叶子项点击的统一处理：触发 onQuickAction（消息派发由 AIChat 主类的 handleQuickAction 负责）
     */
    private _handleActionLeafClick;
    /**
     * 内置"相关度"按钮（接口里没有，写死追加在右侧）
     * - 父按钮 actionType: 'builtinRelevance'，children 为 低/中/高
     * - 选中子项后不发消息，只切换 level 状态 + 改父按钮文案
     */
    private _buildBuiltinRelevanceAction;
    /**
     * 未开通态：权益对比表 DOM（普通版 vs AI智能版）
     * 数据来自 locale.features，结构：行(name + tag) | basic ✓/✗ | ai ✓
     * 视觉规格：表格 cornerRadius 8 / 行高 32 / AI智能版列贯穿蓝紫渐变高亮
     */
    private _renderFeatureTable;
    /**
     * 打开 quickAction 子菜单 popover（向上弹）
     * @param anchor 父按钮
     * @param items 子项
     * @param onSelect 选中回调
     * @param opts.focusFirst 打开后聚焦第一个子项（键盘触发）
     */
    private _openActionPopover;
    /**
     * 计算 popover 位置：默认向上弹（紧贴 anchor 上方）；空间不足才 flip 下方
     * popover 挂在 rootElement 内，使用相对 rootElement 的坐标
     * 设计稿 5:345：popover 左侧与父按钮左侧对齐
     */
    private _positionPopover;
    /**
     * 关闭当前打开的 popover
     */
    private _closeActionPopover;
    /**
     * quickActions 横滚 + 渐变蒙层（受 data-can-scroll-left/right 控制）
     * - 鼠标 wheel deltaY 转 scrollLeft
     * - ResizeObserver 监听容器宽度变化
     */
    private _setupQuickActionsScroll;
    /**
     * 处理视频卡点击：本地"播放中"乐观 UI（互斥） + 触发 onVideoPlay 让上层跳转
     *
     * 实现细节：
     * - 多卡片互斥：点 B 时 A 立刻清掉播放中态
     * - 乐观 UI：根据 `videoLong` / `startTime~endTime` 算时长，本地 setTimeout 自动复原
     * - 不监听播放器实际播放进度；不依赖播放器事件（设计文档明确不做双向同步）
     * @param video 被点的视频对象
     * @param event 原生 click 事件（用于通过 currentTarget 找回卡片 DOM）
     */
    private _handleVideoCardClick;
    /**
     * 处理发送消息
     */
    private handleSendMessage;
    /**
     * 滚动到底部
     */
    private scrollToBottom;
    /**
     * 获取 UI 根节点（抽屉模式下由 AIChat 交给 Drawer 作为 content 挂载）
     */
    getElement(): HTMLElement | null;
    /**
     * 添加消息
     * @param message 消息项
     */
    addMessage(message: MessageItem): void;
    /**
     * 显示搜索结果
     * @param videos 视频列表
     * @param query 搜索关键词
     */
    showSearchResult(videos: VideoItem[], query: string): void;
    /**
     * 显示视频列表视图
     */
    private showVideoListView;
    /**
     * 显示总结数据
     * @param summary 总结数据
     */
    showSummary(summary: any): void;
    /**
     * 显示错误信息
     * @param message 错误信息
     */
    showError(message: string): void;
    /**
     * 显示加载状态
     */
    showLoading(): void;
    /**
     * 隐藏加载状态
     */
    hideLoading(): void;
    /**
     * 切换视图
     * @param viewType 视图类型：'welcome' | 'chat' | 'summary'
     */
    switchView(viewType: string): void;
    /**
     * 销毁UI
     */
    destroy(): void;
    /**
     * 更新AI对话推荐内容
     * @param data 推荐内容数据
     */
    updateChatSuggested(data: ChatSuggestedData): void;
}

/**
 * @description AI 服务接口：获取推荐内容、发送对话。继承 `@ezuikit/control-core` 的 Services，
 * AIChat 通过 `config.createServices` 把它作为实例上的 `services`（与控件共用设备与鉴权配置）
 * @author Ezviz-OpenBiz
 * @since 2026-01-29
 */

/**
 * AI 服务：在 Core 的 Services（`get` / `post` / `abortAll` 等，地址拼接 `env.domain`，默认携带 `clientType` /
 * `accessToken` / `deviceSerial` / `localIndex` 请求头）上增加 AI 接口。
 *
 * 在 AIChat 中即 `aiChat.services`，`AIChat.updateOptions` 会同步更新它；也可以单独使用，`baseURL` 作为接口域名。
 *
 * @example
 * ```ts
 * const services = new Services({ baseURL: 'https://open.ys7.com', accessToken: 'at.xxx', deviceSerial: 'BC1234567', channelNo: 1 });
 * const { code, data } = await services.getChatSuggested();
 * services.updateOptions({ accessToken: 'at.new' });
 * services.abortAll();
 * ```
 */
declare class Services extends Services$1 {
    /**
     * @param options 配置；`baseURL` 作为接口域名（同 `env.domain`）
     */
    constructor(options?: ServicesOptions & Partial<ControlServiceOptions>);
    /**
     * 更新配置（浅合并），下次请求生效。`baseURL` 作为接口域名（`env.domain`）
     * @param options 新的配置
     */
    updateOptions(options?: Partial<ServicesOptions> & Partial<ControlServiceOptions>): void;
    /**
     * 获取AI对话默认推荐内容
     */
    getChatSuggested(): Promise<ApiResponse<ChatSuggestedData>>;
    /**
     * 发送AI对话内容
     */
    sendAIChatCompletions(message: string, options?: {
        relevanceLevel?: number;
    }): Promise<ApiResponse<void>>;
}

/** 内置文案（不带命名空间） */
declare const AICHAT_LOCALES: {
    zh: {
        welcome: {
            title: string;
            subtitle: string;
            description: string;
            exampleQueries: string[];
            disabledTitle: string;
            disabledDescription: string;
        };
        features: {
            title: string;
            basicLabel: string;
            aiLabel: string;
            items: ({
                name: string;
                basic: boolean;
                ai: boolean;
                tag?: undefined;
            } | {
                name: string;
                tag: string;
                basic: boolean;
                ai: boolean;
            })[];
        };
        quickActions: {
            search: {
                label: string;
                message: string;
            };
            summary: {
                label: string;
                message: string;
            };
            highlights: {
                label: string;
                message: string;
            };
            relevance: {
                label: string;
                options: {
                    label: string;
                    level: number;
                }[];
                /** 是否移动端 */
                labelTpl: string;
            };
        }; /** 初始消息列表 */
        input: {
            placeholder: string;
            send: string;
        };
        searchResult: {
            found: string;
            viewAll: string;
            noResult: string;
        };
        summary: {
            title: string;
            timeRange: string;
            highlights: string;
            more: string;
        };
        error: {
            network: string;
            permission: string;
            unknown: string;
        };
        disclaimer: string;
        buttons: {
            close: string;
            back: string;
            confirm: string;
            cancel: string;
            upgrade: string;
            upgradeHint: string;
        };
    };
    en: {
        welcome: {
            title: string;
            subtitle: string;
            description: string;
            exampleQueries: string[];
            disabledTitle: string;
            disabledDescription: string;
        };
        features: {
            title: string;
            basicLabel: string;
            aiLabel: string;
            items: ({
                name: string;
                basic: boolean;
                ai: boolean;
                tag?: undefined;
            } | {
                name: string;
                tag: string;
                basic: boolean;
                ai: boolean;
            })[];
        };
        quickActions: {
            search: {
                label: string;
                message: string;
            };
            summary: {
                label: string;
                message: string;
            };
            highlights: {
                label: string;
                message: string;
            };
            relevance: {
                label: string;
                options: {
                    label: string;
                    level: number;
                }[];
                labelTpl: string;
            };
        };
        input: {
            placeholder: string;
            send: string;
        };
        searchResult: {
            found: string;
            viewAll: string;
            noResult: string;
        };
        summary: {
            title: string;
            timeRange: string;
            highlights: string;
            more: string;
        };
        error: {
            network: string;
            permission: string;
            unknown: string;
        };
        disclaimer: string;
        buttons: {
            close: string;
            back: string;
            confirm: string;
            cancel: string;
            upgrade: string;
            upgradeHint: string;
        };
    };
};
/**
 * AI对话配置选项。
 *
 * 公共字段见 `@ezuikit/control-core` 的 `ControlCoreOptions`：`language` / `i18n` / `locales`（覆盖文案）/
 * `prefixLocaleKey`（默认 `aichat`）/ `logger` / `deviceSerial` / `channelNo` / `accessToken` / `token` / `env.domain`
 * （优先于 `baseURL`）
 */
interface AIChatOptions extends ControlCoreOptions {
    /** 语言，默认zh */
    language?: 'zh' | 'en';
    /** 容器，支持传入字符串ID或HTMLElement节点 */
    container?: string | HTMLElement;
    /** 是否移动端 */
    isMobile?: boolean;
    /** 初始消息列表 */
    initialMessages?: any[];
    /** 预设问题列表 */
    suggestedQueries?: string[];
    /** AI云存储是否已开通 */
    isAICloudEnabled?: boolean;
    /** 升级服务回调（可选） */
    onUpgradeService?: () => void;
    /** API基础路径，默认 `https://open.ys7.com`；同时传入 `env.domain` 时以 `env.domain` 为准 */
    baseURL?: string;
    /** 访问令牌 */
    accessToken?: string;
    /** 设备序列号 */
    deviceSerial?: string;
    /** 通道号 */
    channelNo?: number | string;
    /** 抽屉方向，默认 `'right'`；仅在构造时读取，运行期可通过 `updateOptions` 更新 */
    drawerPlacement?: 'left' | 'right' | 'bottom';
    /** 抽屉面板宽度（`left` / `right` 方向生效），number 视为 px，默认 375 */
    drawerWidth?: number | string;
    /** 抽屉面板高度（`bottom` 方向生效），number 视为 px，默认 512 */
    drawerHeight?: number | string;
    /**
     * 日志实例（`@ezuikit/utils-logger`），缺省时内部创建。
     * 日志以控件名 `AIChat` 为上下文（`logger.context('AIChat')`），仅在构造时读取。
     */
    logger?: LoggerCls;
}
declare const AIChat_base: _ezuikit_control_core.ControlCoreMixinClass<typeof EventEmitter>;
/**
 * AI视频搜索对话控制类。
 *
 * 始终以抽屉形式展示（依赖 `@ezuikit/control-drawer`）：面板挂在挂载节点 `container` 的左侧、右侧或底部。
 * 继承 `EventEmitter`（eventemitter3）：直接在实例上 `on` / `once` / `off` 监听 {@link AIChat.EVENTS} 中的事件；
 * 并通过 `ControlCoreMixin` 继承 `@ezuikit/control-core` 的公共能力：日志（`logger`）、多语言（`i18n` / `t()`，
 * 命名空间 `aichat`）、设备与鉴权配置（`deviceSerial` / `accessToken` / `token` / `domain` 等）。
 */
declare class AIChat extends AIChat_base<typeof AICHAT_LOCALES> {
    /** 版本号 */
    static VERSION: string;
    /** 事件常量 */
    static EVENTS: {
        /** 打开AI对话界面 */
        open: string;
        /** 关闭AI对话界面 */
        close: string;
        /** 用户发送消息（上层需要监听并调用AI接口） */
        messageSent: string;
        /** 快捷操作点击（上层需要监听并处理） */
        quickAction: string;
        /** 视频播放请求 */
        videoPlay: string;
        /** 查看全部视频列表 */
        viewAll: string;
        /** 升级服务点击 */
        upgradeService: string;
        /** 错误事件 */
        error: string;
    };
    /** 配置选项 */
    options: AIChatOptions;
    /** UI控制器 */
    aiChatUI: AIChatUI;
    /**
     * 服务实例：继承自 ControlCore 的 `services`（由 `config.createServices` 创建为 AI 服务），
     * 与控件共用设备与鉴权配置，`updateOptions` 后下次请求生效。始终存在；没有 accessToken 时不发起 AI 请求
     */
    readonly services: Services;
    /** 是否已打开 */
    isOpen: boolean;
    /** 对话历史 */
    messageHistory: any[];
    /** 当前搜索结果 */
    currentSearchResult: VideoItem[];
    /** AI对话推荐内容 */
    chatSuggestedData: ChatSuggestedData | null;
    /** 当前相关度等级（1=低 2=中 3=高） */
    private _currentRelevanceLevel;
    /** 抽屉实例（始终创建；destroy 后置 null） */
    private _drawer;
    /**
     * 构造函数
     * @param options 配置选项
     */
    constructor(options: AIChatOptions);
    /**
     * 处理用户消息
     * @param message 消息内容
     */
    private handleUserMessage;
    /**
     * 将响应数据转换为 SummaryData 格式
     * @param data 响应数据
     * @param query 查询关键词
     * @returns SummaryData
     */
    private convertToSummaryData;
    /**
     * 按 videoKeywordInt 的值对数据进行分组
     * @param data 原始数据数组
     * @returns 分组后的数据数组
     */
    private groupByVideoKeywordInt;
    /**
     * 处理快捷操作
     * @param actionType 操作类型
     * @param messageContent 消息内容（可选）
     */
    private handleQuickAction;
    /**
     * 处理视频播放
     * @param video 视频项
     */
    private handleVideoPlay;
    /**
     * 处理查看全部
     * @param videos 视频列表
     */
    private handleViewAll;
    /**
     * 处理升级服务
     */
    private handleUpgradeService;
    /**
     * 加载AI对话推荐内容
     */
    private loadChatSuggested;
    /**
     * 抽屉开合回调：由 Drawer 的关闭按钮 / 遮罩 / Esc / `open` 变化触发，同步内部状态与事件
     * @param open 当前是否打开
     */
    private _handleDrawerOpenChange;
    /**
     * 将 `drawerPlacement` 配置解析为抽屉方向（非法值回退 right）
     */
    private static _resolveDrawerPlacement;
    /**
     * 打开AI对话界面
     */
    open(): void;
    /**
     * 关闭AI对话界面
     */
    close(): void;
    /**
     * 添加用户消息（由上层调用）
     * @param message 消息内容
     */
    addUserMessage(message: string): void;
    /**
     * 添加AI消息（由上层调用）
     * @param message 消息内容
     * @param data 附加数据
     */
    addAIMessage(message: string, data?: any): void;
    /**
     * 显示搜索结果（由上层调用）
     * @param videos 视频列表
     * @param query 搜索关键词
     */
    showSearchResult(videos: VideoItem[], query: string): void;
    /**
     * 显示总结数据（由上层调用）
     * @param summary 总结数据
     */
    showSummary(summary: any): void;
    /**
     * 显示重点事件（由上层调用）
     * @param highlights 重点事件列表
     */
    showHighlights(highlights: HighlightEvent[]): void;
    /**
     * 显示错误信息（由上层调用）
     * @param message 错误信息
     */
    showError(message: string): void;
    /**
     * 显示加载状态（由上层调用）
     */
    showLoading(): void;
    /**
     * 隐藏加载状态（由上层调用）
     */
    hideLoading(): void;
    /**
     * 更新配置
     * @param options 新的配置选项
     */
    updateOptions(options: Partial<AIChatOptions>): void;
    /**
     * 触发事件（覆盖 eventemitter3 的 `emit`）。
     *
     * 监听器抛出的异常会被捕获并通过 logger 打印，不会中断控件内部流程；
     * 同一次触发中，排在出错监听器之后的监听器不再执行。
     * `on` / `once` / `off` / `removeAllListeners` 等方法直接继承自 eventemitter3。
     * @param event 事件名称，见 {@link AIChat.EVENTS}
     * @param args 事件参数
     * @returns 该事件是否有监听器
     */
    emit(event: string | symbol, ...args: any[]): boolean;
    /**
     * 销毁实例
     */
    destroy(): void;
}

export { AIChat as default };
export type { AIChatOptions };
