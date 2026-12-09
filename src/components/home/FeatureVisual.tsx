"use client";

import {
  BookOpen,
  CalendarCheck,
  Check,
  FileText,
  Globe,
  GraduationCap,
  Link2,
  MessageCircle,
  PlayCircle,
  Sparkles,
  UserRoundCheck,
} from "lucide-react";
import { useTranslations } from "@/i18n/client";

export type FeatureVisualKind = "builder" | "knowledge" | "channels" | "actions" | "insights";

const Frame = ({ children }: { children: React.ReactNode }) => (
  <div className="relative rounded-xl border border-border bg-surface-subtle p-4 sm:p-6">
    <div className="rounded-lg border border-border bg-card p-5 shadow-card">{children}</div>
  </div>
);

const BuilderVisual = () => {
  const t = useTranslations();
  const rows = [
    [t("home.mock.builderRole"), t("home.mock.builderRoleValue")],
    [t("home.mock.builderTone"), t("home.mock.builderToneValue")],
    [t("home.mock.builderLanguages"), t("home.mock.builderLanguagesValue")],
    [t("home.mock.builderHandoff"), t("home.mock.builderHandoffValue")],
  ];
  return (
    <Frame>
      <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <GraduationCap className="h-5 w-5 text-primary" />
        </div>
        <div className="min-w-0">
          <p className="font-medium text-foreground">{t("home.mock.builderName")}</p>
          <p className="text-xs text-muted-foreground">{t("home.mock.builderOrg")}</p>
        </div>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          {t("home.mock.builderLive")}
        </span>
      </div>
      <dl className="divide-y divide-border-subtle">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-4 py-3 last:pb-0">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-right text-sm font-medium text-foreground">{value}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  );
};

const KnowledgeVisual = () => {
  const t = useTranslations();
  const sources = [
    { Icon: FileText, name: t("home.mock.kbSource0"), meta: t("home.mock.kbMeta0") },
    { Icon: BookOpen, name: t("home.mock.kbSource1"), meta: t("home.mock.kbMeta1") },
    { Icon: Globe, name: t("home.mock.kbSource2"), meta: t("home.mock.kbMeta2") },
    { Icon: PlayCircle, name: t("home.mock.kbSource3"), meta: t("home.mock.kbMeta3") },
  ];
  return (
    <Frame>
      <p className="text-sm font-medium text-foreground">{t("home.mock.kbTitle")}</p>
      <ul className="mt-4 space-y-2.5">
        {sources.map(({ Icon, name, meta }) => (
          <li key={name} className="flex items-center gap-3 rounded-md border border-border-subtle px-3 py-2.5">
            <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-foreground">{name}</p>
              <p className="text-xs text-muted-foreground">{meta}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
              <Check className="h-3.5 w-3.5" />
              {t("home.mock.kbTrained")}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
};

const ChannelsVisual = () => {
  const t = useTranslations();
  return (
    <Frame>
      <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
        <MessageCircle className="h-4 w-4 text-primary" />
        <p className="text-sm font-medium text-foreground">{t("home.mock.chatUser")}</p>
        <span className="ml-auto text-xs text-muted-foreground">{t("home.mock.chatChannel")}</span>
      </div>
      <div className="mt-4 space-y-3">
        <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-secondary px-4 py-2.5 text-sm text-secondary-foreground">
          {t("home.mock.chatQuestion")}
        </div>
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
          {t("home.mock.chatReply")}
        </div>
        <p className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
          <Link2 className="h-3 w-3 text-primary" />
          {t("home.mock.chatSource")}
        </p>
      </div>
    </Frame>
  );
};

const ActionsVisual = () => {
  const t = useTranslations();
  return (
    <Frame>
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <CalendarCheck className="h-5 w-5 text-primary" />
        </div>
        <div className="min-w-0">
          <p className="font-medium text-foreground">{t("home.mock.bookTitle")}</p>
          <p className="mt-1 text-xs text-muted-foreground">{t("home.mock.bookDetail")}</p>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-md bg-surface-subtle p-3">
          <dt className="text-xs text-muted-foreground">{t("home.mock.bookNameLabel")}</dt>
          <dd className="mt-1 text-sm font-medium text-foreground">{t("home.mock.bookName")}</dd>
        </div>
        <div className="rounded-md bg-surface-subtle p-3">
          <dt className="text-xs text-muted-foreground">{t("home.mock.bookSlotLabel")}</dt>
          <dd className="mt-1 text-sm font-medium text-foreground">{t("home.mock.bookSlot")}</dd>
        </div>
      </dl>
      <div className="mt-4 flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-xs text-foreground">
        <UserRoundCheck className="h-3.5 w-3.5 shrink-0 text-primary" />
        {t("home.mock.bookHandoff")}
      </div>
    </Frame>
  );
};

const InsightsVisual = () => {
  const t = useTranslations();
  const bars = [34, 41, 39, 52, 58, 63, 74, 86];
  const topics = [t("home.mock.insightsTopic0"), t("home.mock.insightsTopic1"), t("home.mock.insightsTopic2")];
  return (
    <Frame>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <p className="text-xs text-muted-foreground">{t("home.mock.insightsChats")}</p>
          <p className="mt-1 text-lg font-semibold text-foreground">3,214</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{t("home.mock.insightsResolved")}</p>
          <p className="mt-1 text-lg font-semibold text-foreground">87%</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{t("home.mock.insightsLeads")}</p>
          <p className="mt-1 text-lg font-semibold text-foreground">412</p>
        </div>
      </div>
      <div className="mt-6 flex h-24 items-end gap-2" aria-hidden="true">
        {bars.map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-sm ${i === bars.length - 1 ? "bg-primary" : "bg-primary/25"}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{t("home.mock.insightsWeek")}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span className="text-xs text-muted-foreground">{t("home.mock.insightsTopicsLabel")}</span>
        {topics.map((topic) => (
          <span key={topic} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-secondary-foreground">
            {topic}
          </span>
        ))}
      </div>
    </Frame>
  );
};

const visuals: Record<FeatureVisualKind, () => React.JSX.Element> = {
  builder: BuilderVisual,
  knowledge: KnowledgeVisual,
  channels: ChannelsVisual,
  actions: ActionsVisual,
  insights: InsightsVisual,
};

const FeatureVisual = ({ kind }: { kind: FeatureVisualKind }) => {
  const Visual = visuals[kind];
  return <Visual />;
};

export default FeatureVisual;
