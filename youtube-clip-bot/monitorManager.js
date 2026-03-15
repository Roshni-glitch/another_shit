const { LiveChat } = require('youtube-chat');
const { createClip } = require('./clipper');
const { exec } = require('child_process');
require('dotenv').config();

process.on('unhandledRejection', (reason, promise) => {
    console.error('[Bot] Unhandled Rejection at:', promise, 'reason:', reason);
});

class ChannelMonitor {
    constructor(channelUrl, name) {
        this.channelUrl = this.normalizeUrl(channelUrl);
        this.name = name;
        this.isLive = false;
        this.liveId = null;
        this.chat = null;
        this.checkInterval = null;
    }

    normalizeUrl(url) {
        if (!url.startsWith('http')) {
            if (url.startsWith('@')) return `https://www.youtube.com/${url}`;
            return `https://www.youtube.com/channel/${url}`;
        }
        return url.split('/live')[0]; // Remove /live if present
    }

    async getLiveVideoId() {
        const checkUrl = `${this.channelUrl}/live`;
        return new Promise((resolve) => {
            // Use yt-dlp --get-id on the /live endpoint
            exec(`yt-dlp --get-id "${checkUrl}"`, (error, stdout) => {
                if (error || !stdout.trim()) {
                    resolve(null);
                } else {
                    const id = stdout.trim().split('\n').pop(); // Get last line in case of warnings
                    resolve(id.length === 11 ? id : null); // YouTube IDs are 11 chars
                }
            });
        });
    }

    async start() {
        console.log(`[Monitor] Starting monitor for ${this.name} (${this.channelUrl})`);
        this.check();
        this.checkInterval = setInterval(() => this.check(), 60000);
    }

    async stop() {
        console.log(`[Monitor] Stopping monitor for ${this.name}`);
        if (this.checkInterval) clearInterval(this.checkInterval);
        if (this.chat) this.chat.stop();
    }

    async check() {
        const liveId = await this.getLiveVideoId();
        if (liveId && !this.isLive) {
            console.log(`[Monitor] ${this.name} went live: ${liveId}`);
            this.isLive = true;
            this.liveId = liveId;
            this.startChat(liveId);
        } else if (!liveId && this.isLive) {
            console.log(`[Monitor] ${this.name} stream ended.`);
            this.isLive = false;
            if (this.chat) this.chat.stop();
        }
    }

    startChat(liveId) {
        console.log(`[Monitor] Starting chat monitor for ${this.name} (Video ID: ${liveId})`);
        this.chat = new LiveChat({ liveId });
        this.chat.on('chat', async (item) => {
            const msg = item.message.map(m => m.text || '').join('').trim();
            console.log(`[Chat] ${item.author.name}: ${msg}`);
            if (msg.startsWith('!clip')) {
                const clipName = msg.split(' ').slice(1).join('_') || `clip_${this.name}`;
                console.log(`[Monitor] Triggering clip: ${clipName}`);
                try {
                    const videoUrl = `https://www.youtube.com/watch?v=${liveId}`;
                    await createClip(videoUrl, clipName);
                } catch (e) {
                    console.error(`[Monitor] Clip failed for ${this.name}:`, e);
                }
            }
        });
        this.chat.start();
    }
}

class MonitorManager {
    constructor() {
        this.monitors = new Map();
    }

    addChannel(url, name) {
        if (this.monitors.has(url)) return;
        const monitor = new ChannelMonitor(url, name);
        this.monitors.set(url, monitor);
        monitor.start();
    }

    removeChannel(url) {
        const monitor = this.monitors.get(url);
        if (monitor) {
            monitor.stop();
            this.monitors.delete(url);
        }
    }

    getStatus() {
        return Array.from(this.monitors.values()).map(m => ({
            name: m.name,
            url: m.channelUrl,
            isLive: m.isLive,
            liveId: m.liveId
        }));
    }
}

module.exports = new MonitorManager();
