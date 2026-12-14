import { ControlCoreOptions, ControlCore } from '@ezuikit/control-core';
import { LoggerCls } from '@ezuikit/utils-logger';
import EventEmitter from 'eventemitter3';

/** 内置文案（对讲服务错误码 → 文案，不带命名空间） */
declare const TALK_LOCALES: {
    zh: Record<string, string>;
    en: Record<string, string>;
};
/**
 * Talk 对讲功能类配置。
 *
 * 公共字段见 `@ezuikit/control-core` 的 `ControlCoreOptions`：`language`（错误码文案语言）/ `i18n` / `locales`（覆盖错误码文案）/
 * `prefixLocaleKey`（默认 `talk`）/ `logger` 以及下列设备与鉴权字段
 */
interface TalkOptions extends Omit<ControlCoreOptions, 'deviceSerial' | 'channelNo' | 'accessToken' | 'token' | 'env'> {
    /**
     * 设备序列号
     */
    deviceSerial: string;
    /**
     * 通道号， 默认1
     */
    channelNo: string | number;
    /**
     * 访问令牌，如果和 token 一起传入，优先使用 accessToken
     */
    accessToken: string;
    /**
     * 小权限 token（未传 accessToken 时使用）
     *
     * 如果使用小权限token, 最少需要传token.deviceToken.global、token.deviceToken.video和token.streamToken.talk
     *
     * 私有流小权限 {@link https://open.ys7.com/help/4293}
     */
    token?: {
        deviceToken: {
            global: string;
            video: string;
        };
        streamToken: {
            talk: string;
        };
    };
    env?: {
        domain: string;
    };
    capacity?: {
        support_talk: string | null;
        support_switch_talkmode: string | null;
    };
    /**
     * 日志实例（`@ezuikit/utils-logger`），缺省时内部创建。
     * 日志以控件名 `Talk` 为上下文（`logger.context('Talk')`），仅在构造时读取。
     * Janus（WebRTC 信令）的调试日志也会转到这里（trace / debug 归为 info 级别）。
     */
    logger?: LoggerCls;
}
declare global {
    interface Window {
        tts?: any;
        stopTalk: () => void;
        startTalk: (options: any) => void;
        Janus_Talk: any;
    }
}
/**
 * 对讲控件。继承 `@ezuikit/control-core` 的 ControlCore：日志（`logger`）、多语言（`i18n` / `t()`，命名空间 `talk`，
 * 用于对讲服务错误码文案）、设备与鉴权配置（`deviceSerial` / `token` / `domain` 等）
 */
declare class Talk extends ControlCore<typeof TALK_LOCALES> {
    static VERSION: string;
    options: TalkOptions;
    gainNode: GainNode | null;
    volumeGain: any;
    volumeChangeInterval: number | null;
    microphoneId: any;
    audioLeft: HTMLDivElement;
    audioRight: HTMLDivElement;
    eventEmitter: EventEmitter;
    talkOptions: any;
    ttsTalk: any;
    isTalking: boolean;
    constructor(options?: Partial<TalkOptions>);
    destroy: () => void;
    startTalk: (callback?: ((isGb: boolean) => void) | undefined) => void;
    stopTalk: () => void;
    /**
     * 把当前配置中的设备与鉴权字段同步到 `services`（ControlCore 的单一数据源）：下次请求生效
     */
    private syncServiceOptions;
    /**
     * @param options 更新配置项
     */
    updateOptions(options: any): void;
    changeTalkChannelNo: (channelNo: number) => void;
    _customizeStream: (stream: MediaStream) => Promise<unknown>;
    setVolumeGain: (volume: number) => {
        code: number;
        msg: string;
        res: null;
    };
    observeVolumeChange: (options?: any) => void;
    getMicrophonePermission: () => Promise<unknown>;
    getMicrophonesList: () => Promise<unknown>;
    setProfile: (options: any) => void;
}

export { Talk as default };
export type { TalkOptions };
