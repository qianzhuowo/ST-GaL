// BGM 播放器：两个 <audio> 交替淡入淡出；音量、静音、仅前台播放。
// 浏览器要求先有用户交互才能出声：play() 被拒时等下一次点击再试。
export interface PlayerOptions {
    volume: number;
    muted: boolean;
    foregroundOnly: boolean;
}

const FADE_MS = 800;

export class BgmPlayer {
    private decks: [HTMLAudioElement, HTMLAudioElement];
    private active: 0 | 1 = 0;
    private currentId: string | null = null;
    private urls = new Map<string, string>();
    private fadeTimer: ReturnType<typeof setInterval> | null = null;
    private waitingGesture = false;
    private hiddenPaused = false;
    /** 最近一次 play() 的结果，供界面显示「点一下开始播放」 */
    blocked = false;

    constructor(private options: PlayerOptions, private onState: () => void = () => {}) {
        this.decks = [this.makeDeck(), this.makeDeck()];
        document.addEventListener('visibilitychange', this.onVisibility);
    }

    private makeDeck(): HTMLAudioElement {
        const a = new Audio();
        a.loop = true;
        a.preload = 'auto';
        a.volume = 0;
        return a;
    }

    get playingId(): string | null {
        return this.currentId;
    }

    private target(): number {
        return this.options.muted ? 0 : this.options.volume;
    }

    setOptions(options: PlayerOptions): void {
        this.options = { ...options };
        const deck = this.decks[this.active];
        if (!this.fadeTimer) deck.volume = this.target();
    }

    /** 切到某首（blob 由调用方提供并缓存 object URL）；null = 淡出停止 */
    play(id: string | null, blob: Blob | null): void {
        if (id === this.currentId) return;
        this.currentId = id;
        const from = this.decks[this.active];
        let to: HTMLAudioElement | null = null;
        if (id && blob) {
            this.active = this.active === 0 ? 1 : 0;
            to = this.decks[this.active];
            let url = this.urls.get(id);
            if (!url) {
                url = URL.createObjectURL(blob);
                this.urls.set(id, url);
            }
            to.src = url;
            to.currentTime = 0;
            to.volume = 0;
            this.start(to);
        }
        this.fade(from, to);
        this.onState();
    }

    private start(deck: HTMLAudioElement): void {
        if (this.options.foregroundOnly && document.hidden) {
            this.hiddenPaused = true;
            return;
        }
        deck.play().then(() => {
            this.blocked = false;
            this.onState();
        }).catch(() => {
            this.blocked = true;
            this.onState();
            if (this.waitingGesture) return;
            this.waitingGesture = true;
            const retry = () => {
                this.waitingGesture = false;
                if (this.currentId) this.start(this.decks[this.active]);
            };
            document.addEventListener('pointerdown', retry, { once: true, capture: true });
            document.addEventListener('keydown', retry, { once: true, capture: true });
        });
    }

    private fade(from: HTMLAudioElement, to: HTMLAudioElement | null): void {
        if (this.fadeTimer) clearInterval(this.fadeTimer);
        const startFrom = from.volume;
        const goal = this.target();
        const t0 = performance.now();
        this.fadeTimer = setInterval(() => {
            const k = Math.min(1, (performance.now() - t0) / FADE_MS);
            if (from !== to) from.volume = Math.max(0, startFrom * (1 - k));
            if (to) to.volume = Math.min(1, goal * k);
            if (k >= 1) {
                clearInterval(this.fadeTimer!);
                this.fadeTimer = null;
                if (from !== to) {
                    from.pause();
                    from.removeAttribute('src');
                    from.load();
                }
            }
        }, 50);
    }

    private onVisibility = (): void => {
        if (!this.options.foregroundOnly) return;
        const deck = this.decks[this.active];
        if (document.hidden) {
            if (!deck.paused) {
                deck.pause();
                this.hiddenPaused = true;
            }
        } else if (this.hiddenPaused && this.currentId) {
            this.hiddenPaused = false;
            deck.volume = this.target();
            this.start(deck);
        }
    };

    /** 当前正在出声的 <audio>（验证与调试用） */
    get element(): HTMLAudioElement {
        return this.decks[this.active];
    }

    destroy(): void {
        if (this.fadeTimer) clearInterval(this.fadeTimer);
        document.removeEventListener('visibilitychange', this.onVisibility);
        for (const d of this.decks) {
            d.pause();
            d.removeAttribute('src');
            d.load();
        }
        for (const url of this.urls.values()) URL.revokeObjectURL(url);
        this.urls.clear();
        this.currentId = null;
    }
}
