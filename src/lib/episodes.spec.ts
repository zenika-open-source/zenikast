import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import episodes from "./episodes.json";
import {
  FEATURED_EPISODE,
  NAVIGATION_ITEMS,
  PODCAST_PLATFORMS,
  SAISON_1_EPISODES,
  SAISON_2_EPISODES,
  SAISON_3_EPISODES,
  SAISON_4_EPISODES,
  SITE_CONFIG,
} from "./constants";

describe("episodes.json integrity", () => {
  const seasonEntries = Object.entries(episodes);

  it("should contain seasons 1 to 4 as non-empty arrays", () => {
    expect(Object.keys(episodes)).toEqual(
      expect.arrayContaining(["saison1", "saison2", "saison3", "saison4"]),
    );
    for (const [, seasonEpisodes] of seasonEntries) {
      expect(Array.isArray(seasonEpisodes)).toBe(true);
      expect(seasonEpisodes.length).toBeGreaterThan(0);
    }
  });

  it("should have valid metadata and unique IDs for every episode", () => {
    for (const [seasonKey, seasonEpisodes] of seasonEntries) {
      const expectedSeason = Number(seasonKey.replace("saison", ""));
      const ids = new Set<number>();

      for (const episode of seasonEpisodes) {
        expect(typeof episode.id).toBe("number");
        expect(ids.has(episode.id)).toBe(false);
        ids.add(episode.id);

        expect(episode.season).toBe(expectedSeason);
        expect(typeof episode.episodeNumber).toBe("number");
        expect(episode.title.trim().length).toBeGreaterThan(0);
        expect(episode.description.trim().length).toBeGreaterThan(0);
        expect(episode.date.trim().length).toBeGreaterThan(0);
        expect(episode.duration.trim().length).toBeGreaterThan(0);
        expect(episode.status.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("should reference existing image files in public/", () => {
    const publicDir = path.resolve(process.cwd(), "public");

    for (const [, seasonEpisodes] of seasonEntries) {
      for (const episode of seasonEpisodes) {
        expect(episode.image).toMatch(/^\//);
        const imagePath = path.join(publicDir, episode.image.slice(1));
        expect(
          fs.existsSync(imagePath),
          `Missing image file for ${episode.title}: ${episode.image}`,
        ).toBe(true);
      }
    }
  });
});

describe("constants", () => {
  it("should sort each season episodes by episodeNumber descending", () => {
    const seasons = [
      SAISON_1_EPISODES,
      SAISON_2_EPISODES,
      SAISON_3_EPISODES,
      SAISON_4_EPISODES,
    ];

    for (const seasonEpisodes of seasons) {
      for (let i = 1; i < seasonEpisodes.length; i++) {
        expect(seasonEpisodes[i - 1].episodeNumber).toBeGreaterThanOrEqual(
          seasonEpisodes[i].episodeNumber,
        );
      }
    }
  });

  it("should expose a valid featured episode from the latest season", () => {
    expect(FEATURED_EPISODE).toBeDefined();
    expect(FEATURED_EPISODE.season).toBe(4);
    const maxSeason4Id = Math.max(...SAISON_4_EPISODES.map((ep) => ep.id));
    expect(FEATURED_EPISODE.id).toBe(maxSeason4Id);
  });

  it("should define site config, navigation items, and podcast platforms", () => {
    expect(SITE_CONFIG.name).toBe("Zenikast");
    expect(NAVIGATION_ITEMS.length).toBeGreaterThan(0);
    expect(PODCAST_PLATFORMS.length).toBeGreaterThan(0);
  });
});
