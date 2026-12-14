-- Onboarding now ends on Home after account → marketplaces → connect, before the AI notice (shown just before
-- the first haul). Record when setup finished, so a seller who signs in on a new phone skips it. [H] order: see
-- the design doc's open questions (conflicts with PRD R-33).
alter table public.profiles add column onboarded_at timestamptz;

grant update (onboarded_at) on public.profiles to authenticated;

-- Sellers who agreed to the AI notice under the old flow had already finished onboarding.
update public.profiles set onboarded_at = ai_notice_at where onboarded_at is null and ai_notice_at is not null;
