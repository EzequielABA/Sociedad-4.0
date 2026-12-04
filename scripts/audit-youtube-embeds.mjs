import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(root, ".playwright-browsers");
const { chromium } = await import("playwright");
const videos = JSON.parse(await fs.readFile(path.join(root, "content", "videos.json"), "utf8")).items;
const baseUrl = process.env.SOCIETY_LOCAL_URL ?? "http://localhost:3000";
const results = [];
const browser = await chromium.launch({ headless: true });

async function getOEmbed(item) {
  const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(item.url)}&format=json`;
  try {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) return { status: response.status };
    const data = await response.json();
    return { status: response.status, title: data.title, channel: data.author_name, channelUrl: data.author_url };
  } catch (error) {
    return { error: String(error?.message ?? error) };
  }
}

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${baseUrl}/videos`, { waitUntil: "domcontentloaded", timeout: 45_000 });
  for (const item of videos) {
    const result = {
      id: item.id,
      youtubeId: item.youtubeId,
      expectedTitle: item.title,
      selectionStatus: item.selectionStatus,
      oEmbed: await getOEmbed(item),
    };
    const entry = page.locator(`#${item.id}`);
    const iframe = entry.locator("iframe");
    try {
      await entry.scrollIntoViewIfNeeded({ timeout: 8_000 });
      await iframe.waitFor({ state: "attached", timeout: 8_000 });
      let frame = page.frames().find((candidate) => candidate.url().includes(item.youtubeId));
      for (let attempt = 0; !frame && attempt < 15; attempt += 1) {
        await page.waitForTimeout(500);
        frame = page.frames().find((candidate) => candidate.url().includes(item.youtubeId));
      }
      if (!frame) throw new Error("iframe content frame unavailable");
      await frame.locator("body").waitFor({ state: "visible", timeout: 15_000 });
      const playButton = frame.locator(".ytp-large-play-button");
      if (await playButton.count() && await playButton.first().isVisible()) {
        await playButton.first().click({ timeout: 8_000 });
        result.playGesture = "visible_play_button";
      } else {
        await iframe.click({ position: { x: 320, y: 180 }, timeout: 8_000 });
        result.playGesture = "iframe_center_click";
      }
      result.playButtonClicked = true;
      await page.waitForTimeout(3_500);
      result.player = await frame.evaluate(() => {
        const player = document.getElementById("movie_player");
        const videosInFrame = [...document.querySelectorAll("video")];
        const media = videosInFrame[0];
        return {
          title: document.title,
          playerState: typeof player?.getPlayerState === "function" ? player.getPlayerState() : null,
          errorCode: typeof player?.getPlayerErrorCode === "function" ? player.getPlayerErrorCode() : player?.getAttribute("data-errorcode") ?? null,
          playabilityStatus: window.ytInitialPlayerResponse?.playabilityStatus?.status ?? null,
          playabilityReason: window.ytInitialPlayerResponse?.playabilityStatus?.reason ?? null,
          errorText: document.querySelector(".ytp-error-content-wrap, .ytp-error")?.textContent?.trim() ?? null,
          video: media ? {
            readyState: media.readyState,
            currentTime: Math.round(media.currentTime * 10) / 10,
            paused: media.paused,
            videoWidth: media.videoWidth,
            videoHeight: media.videoHeight,
            error: media.error?.code ?? null,
          } : null,
        };
      });
      result.embedStatus = result.player?.errorText ? "player_error" : "loaded";
      result.playbackStatus = result.player?.playerState === 1 || (result.player?.video && !result.player.video.paused && result.player.video.currentTime > 0)
        ? "playing_verified"
        : result.player?.errorText ? "playback_blocked_by_player" : "playback_not_confirmed";
    } catch (error) {
      result.embedStatus = "not_loaded_or_unavailable";
      result.playbackStatus = "not_confirmed";
      result.error = String(error?.message ?? error);
    }
    results.push(result);
    console.log(`${item.id}\t${result.oEmbed?.status ?? result.oEmbed?.error}\t${result.playbackStatus}\t${result.oEmbed?.channel ?? ""}\t${result.oEmbed?.title ?? result.error ?? ""}`);
  }
} finally {
  await browser.close();
}

const report = {
  checkedAt: new Date().toISOString(),
  page: `${baseUrl}/videos`,
  method: "Official YouTube oEmbed metadata plus visible iframe playback attempt in Chromium; no video files downloaded",
  results,
};
const outputDir = path.join(root, "assets-review");
await fs.mkdir(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "youtube-embed-audit.json");
await fs.writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
console.log(`Report: ${path.relative(root, outputPath)}`);
