import { expect, test } from "vitest";
import { adminResultsOverview, type OverviewCampaign } from "./overview";

test("tổng quan cộng lượt nộp theo khoa và tách khảo sát toàn trường", () => {
  const base = { status: "PUBLISHED" as const, startsAt: new Date("2026-11-01"), endsAt: new Date("2026-12-31") };
  const campaigns: OverviewCampaign[] = [
    { ...base, id: "a", scope: "FACULTY", facultyId: "ck", faculty: { name: "Cơ khí" }, _count: { participations: 30, submissions: 10 } },
    { ...base, id: "b", scope: "FACULTY", facultyId: "ck", faculty: { name: "Cơ khí" }, _count: { participations: 30, submissions: 20 } },
    { ...base, id: "c", scope: "UNIVERSITY", facultyId: null, faculty: null, _count: { participations: 60, submissions: 15 } }
  ];
  const overview = adminResultsOverview(campaigns, new Date("2026-11-30"));
  expect(overview).toMatchObject({ campaigns: 3, open: 3, invited: 120, responses: 45, rate: 37.5 });
  expect(overview.groups.find(g => g.id === "ck")).toMatchObject({ campaigns: 2, invited: 60, responses: 30 });
  expect(overview.groups.find(g => g.id === "university")).toMatchObject({ campaigns: 1, invited: 60, responses: 15 });
});
