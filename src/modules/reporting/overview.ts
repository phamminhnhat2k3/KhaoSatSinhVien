import { participationRate } from "./report";
import { campaignPhase, type CampaignState } from "@/modules/survey-campaign/rules";

export type OverviewCampaign = {
  id: string;
  scope: string;
  facultyId: string | null;
  faculty: { name: string } | null;
  status: CampaignState;
  startsAt: Date;
  endsAt: Date;
  _count: { participations: number; submissions: number };
};

export function adminResultsOverview(campaigns: OverviewCampaign[], now = new Date()) {
  const groups = new Map<string, { id: string; name: string; campaigns: number; invited: number; responses: number }>();
  let invited = 0, responses = 0, open = 0;
  for (const campaign of campaigns) {
    invited += campaign._count.participations;
    responses += campaign._count.submissions;
    if (campaignPhase(campaign, now) === "OPEN") open++;
    const id = campaign.scope === "UNIVERSITY" ? "university" : campaign.facultyId ?? "legacy";
    const group = groups.get(id) ?? { id, name: id === "university" ? "Toàn trường" : campaign.faculty?.name ?? "Đợt cũ", campaigns: 0, invited: 0, responses: 0 };
    group.campaigns++;
    group.invited += campaign._count.participations;
    group.responses += campaign._count.submissions;
    groups.set(id, group);
  }
  return { campaigns: campaigns.length, open, invited, responses, rate: participationRate(responses, invited), groups: [...groups.values()].sort((a, b) => a.name.localeCompare(b.name, "vi")) };
}
