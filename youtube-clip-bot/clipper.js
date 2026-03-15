const { exec } = require('child_process');
const path = require('path');
const fs = require('fs-extra');
require('dotenv').config();

const CLIPS_DIR = process.env.CLIPS_DIR || './clips';

/**
 * Clips the last X seconds of a live stream.
 * @param {string} videoUrl The URL of the YouTube Live stream.
 * @param {string} clipName Name for the output file.
 * @param {number} duration Seconds to clip (backward from current time).
 */
async function createClip(videoUrl, clipName, duration = 120) {
    await fs.ensureDir(CLIPS_DIR);
    
    const timestamp = Date.now();
    const fileName = `${clipName.replace(/[^a-z0-9]/gi, '_')}_${timestamp}.mp4`;
    const outputPath = path.join(CLIPS_DIR, fileName);

    console.log(`[Clipper] Starting clip for: ${videoUrl}`);

    return new Promise((resolve, reject) => {
        // Step 1: Get M3U8 URL
        exec(`yt-dlp -g "${videoUrl}"`, (err, stdout) => {
            if (err) {
                console.error(`[Clipper] Failed to get stream URL: ${err.message}`);
                return reject(err);
            }
            const streamUrl = stdout.trim().split('\n')[0];
            console.log(`[Clipper] Stream URL: ${streamUrl}`);

            // Step 2: Use FFmpeg to capture last segments
            // -sseof seeks from the end. For live HLS, this grabs the most recent segments.
            const cmd = `ffmpeg -sseof -${duration} -i "${streamUrl}" -t ${duration} -c copy "${outputPath}"`;
            console.log(`[Clipper] Running: ${cmd}`);

            exec(cmd, (fErr, fOut, fStderr) => {
                if (fErr) {
                    console.error(`[Clipper] FFmpeg Error: ${fErr.message}`);
                    console.error(`[Clipper] FFmpeg Stderr: ${fStderr}`);
                    return reject(fErr);
                }
                console.log(`[Clipper] Clip saved!`);
                resolve(outputPath);
            });
        });
    });
}

module.exports = { createClip };
