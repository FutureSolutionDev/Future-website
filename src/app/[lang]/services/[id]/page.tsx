import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/Components/Common/Button";
import { CtaPanel } from "@/Components/Common/CtaPanel";
import { DataTable } from "@/Components/Common/DataTable";
import { Icon, OutArrow } from "@/Components/Common/Icon";
import { FaqList } from "@/Components/Common/FaqList";
import { JsonLd } from "@/Components/Common/JsonLd";
import { PageHeader } from "@/Components/Common/PageHeader";
import { PriceNote } from "@/Components/Common/PriceNote";
import { SectionLabel } from "@/Components/Common/SectionLabel";
import { ToolChips } from "@/Components/Public/Services/ToolChips";
import { AppShowcase } from "@/Components/Public/Work/AppShowcase";
import { GetServiceById, SERVICES, SHARED_DELIVERABLES, ServiceStack } from "@/Data/Services/Index";
import { GetProjectBySlug } from "@/Data/Projects";
import { Versioned } from "@/Lib/AssetVersion";
import { GetArticle } from "@/Lib/Blog";
import { GetWorkOgImage } from "@/Lib/Images";
import { ResolveWork } from "@/Lib/Resolve";
import { QuestionsSchema, ServiceSchema } from "@/Lib/Schema";
import { BuildMetadata, LANGS, PathFor, ToLang } from "@/Lib/Seo";
import { GetDictionary } from "@/I18n/Index";

type TParams = { params: Promise<{ lang: string; id: string }> };

const SECTION_TITLE = "text-[26px] font-bold md:text-[34px]";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => SERVICES.map((Service) => ({ lang, id: Service.Id })));
}

export async function generateMetadata({ params }: TParams): Promise<Metadata> {
  const { lang, id } = await params;
  const Language = ToLang(lang);
  const Service = GetServiceById(id);
  if (!Service) return {};
  const ShareImage = GetWorkOgImage(Service.Proof.Slug);
  return BuildMetadata({
    Language,
    Path: `/services/${Service.Id}`,
    Title: Service.MetaTitle[Language],
    Description: Service.MetaDescription[Language],
    Keywords: [Service.Title[Language], ...Service.SubServices.map((Sub) => Sub.Title[Language]), ...ServiceStack(Service).slice(0, 4)],
    Images: ShareImage ? [{ ...ShareImage, alt: Service.Title[Language] }] : undefined,
  });
}

export default async function ServicePage({ params }: TParams) {
  const { lang, id } = await params;
  const Language = ToLang(lang);
  const Service = GetServiceById(id);
  if (!Service) notFound();
  const { Common, Pages } = GetDictionary(Language);
  const Copy = Pages.Services;
  const Proof = ResolveWork(Service.Proof.Kind, Service.Proof.Slug, Language);
  const Faqs = Service.Faqs.map((Faq) => ({ Question: Faq.Question[Language], Answer: Faq.Answer[Language] }));
  const App = Service.ShowApp && Service.Proof.Kind === "project" ? GetProjectBySlug(Service.Proof.Slug)?.App : undefined;
  const PricingGuide = Service.Pricing ? GetArticle(Service.Pricing.Guide, Language) : null;
  const Guides = (Service.Guides ?? []).flatMap((Slug) => GetArticle(Slug, Language) ?? []);
  let SectionCount = 0;
  const NextIndex = () => String(++SectionCount).padStart(2, "0");

  return (
    <>
      <JsonLd Data={[ServiceSchema(Service, Language), QuestionsSchema(Faqs)]} />
      <PageHeader
        Language={Language}
        Common={Common}
        Trail={[
          { Name: Common.Nav.Services, Path: PathFor(Language, "/services") },
          { Name: Service.Title[Language], Path: PathFor(Language, `/services/${Service.Id}`) },
        ]}
        Label={Common.Nav.Services}
        Title={Service.MetaTitle[Language]}
        Lead={Service.Intro[Language]}
      >
        <p className="mt-8">
          <ButtonLink Href={PathFor(Language, "/contact")}>{Common.Cta.BookConsultation}</ButtonLink>
        </p>
      </PageHeader>

      <section className="py-20 md:py-[104px]">
        <div className="container-page">
          <SectionLabel As="h2" Index={NextIndex()}>{Copy.WhatWeBuild}</SectionLabel>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {Service.SubServices.map((Sub, Index) => (
              <li key={Sub.Title.en} className="bg-page p-7">
                <span className="font-mono text-xs text-accent-ink">
                  <bdi dir="ltr">{String(Index + 1).padStart(2, "0")}</bdi>
                </span>
                <h3 className="mt-3 text-lg font-bold">{Sub.Title[Language]}</h3>
                <p className="mt-2 text-[15px] text-ink-muted">{Sub.Text[Language]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {Service.Pricing && (
        <section className="bg-subtle py-20 md:py-[104px]">
          <div className="container-page">
            <SectionLabel As="h2" Index={NextIndex()}>{Copy.PricingTitle}</SectionLabel>
            <DataTable
              ClassName="mt-10"
              Caption={Service.Pricing.Caption[Language]}
              Columns={[Copy.PricingColumns.Type, Copy.PricingColumns.Price, Copy.PricingColumns.Duration, Copy.PricingColumns.Includes]}
              Rows={Service.Pricing.Tiers.map((Tier) => [Tier.Title[Language], Tier.Range[Language], Tier.Duration[Language], Tier.Text[Language]])}
            />
            <p className="mt-6 text-ink-muted">{Service.Pricing.Note[Language]}</p>
            <PriceNote Language={Language} ClassName="mt-3" />
            {PricingGuide && (
              <Link
                href={PathFor(Language, `/blog/${PricingGuide.Meta.slug}`)}
                className="mt-4 inline-flex items-center gap-2 font-semibold text-accent-ink underline underline-offset-4"
              >
                {Copy.PricingGuide}
                <OutArrow Size={18} />
              </Link>
            )}
            <p className="mt-8">
              <ButtonLink Href={PathFor(Language, "/contact")}>{Common.Cta.BookConsultation}</ButtonLink>
            </p>
          </div>
        </section>
      )}

      {Service.Steps && (
        <section className="py-20 md:py-[104px]">
          <div className="container-page">
            <SectionLabel As="h2" Index={NextIndex()}>{Copy.StepsTitle}</SectionLabel>
            <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {Service.Steps.map((Step, Index) => (
                <li key={Step.Title.en} className="rounded-lg border border-line bg-surface p-6">
                  <span className="font-mono text-xs text-accent-ink">
                    <bdi dir="ltr">{String(Index + 1).padStart(2, "0")}</bdi>
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{Step.Title[Language]}</h3>
                  <p className="mt-2 text-[15px] text-ink-muted">{Step.Text[Language]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {App && (
        <section className="pb-20 md:pb-[104px]">
          <div className="container-page">
            <AppShowcase
              App={App}
              IconSrc={Versioned(`${App.Folder}/icon.webp`)}
              ScreenSrcs={App.Screens.map((Screen) => Versioned(`${App.Folder}/${Screen.File}`))}
              Language={Language}
              Label={Pages.Project.AppLabel}
              Title={Copy.AppTitle}
              StoreCopy={Common.Stores}
              GalleryCopy={Common.Gallery}
            />
          </div>
        </section>
      )}

      <section className="bg-subtle py-20 md:py-[104px]">
        <div className="container-page">
          <SectionLabel As="h2" Index={NextIndex()}>{Copy.StackTitle}</SectionLabel>
          <dl className="mt-10 grid gap-8 md:grid-cols-2">
            {Service.StackGroups.map((Group) => (
              <div key={Group.Label.en}>
                <dt className="text-sm font-semibold text-ink">{Group.Label[Language]}</dt>
                <dd className="mt-3">
                  <ToolChips Tools={Group.Tools} Language={Language} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 md:py-[104px]">
        <div className="container-page grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <SectionLabel As="h2" Index={NextIndex()}>{Copy.DeliverablesTitle}</SectionLabel>
            <ul className="mt-8 grid gap-3.5">
              {[...Service.Deliverables, ...SHARED_DELIVERABLES].map((Item) => (
                <li key={Item.en} className="flex gap-3 text-ink-muted">
                  <Icon Name="Check" Size={18} ClassName="mt-1 shrink-0 text-accent" />
                  {Item[Language]}
                </li>
              ))}
            </ul>
          </div>
          {Proof && (
            <div>
              <SectionLabel As="h2" Index={NextIndex()}>{Copy.ProofTitle}</SectionLabel>
              <Link href={Proof.Path} className="group mt-8 block overflow-hidden rounded-lg border border-line bg-surface shadow-card">
                {Proof.Cover && (
                  <Image
                    src={Proof.Cover}
                    alt={Proof.Name}
                    width={1200}
                    height={750}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                )}
                <div className="p-6">
                  <p className="text-lg font-bold">{Proof.Name}</p>
                  <p className="mt-1.5 text-[15px] text-ink-muted">{Service.Proof.Note[Language]}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-semibold text-accent-ink">
                    {Copy.ProofCta}
                    <OutArrow Size={18} />
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="bg-subtle py-20 md:py-[104px]">
        <div className="container-page max-w-4xl">
          <SectionLabel As="h2" Index={NextIndex()}>{Copy.FaqTitle}</SectionLabel>
          <FaqList Items={Faqs} />
          {Guides.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold">{Copy.GuidesTitle}</h2>
              <ul className="mt-4 grid gap-3">
                {Guides.map((Guide) => (
                  <li key={Guide.Meta.slug}>
                    <Link
                      href={PathFor(Language, `/blog/${Guide.Meta.slug}`)}
                      className="inline-flex items-center gap-2 font-semibold text-accent-ink underline underline-offset-4"
                    >
                      {Guide.Meta.title}
                      <OutArrow Size={18} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page">
          <h2 className={SECTION_TITLE}>{Copy.OtherServices}</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.filter((Other) => Other.Id !== Service.Id).map((Other) => (
              <li key={Other.Id}>
                <Link
                  href={PathFor(Language, `/services/${Other.Id}`)}
                  className="flex h-full items-center gap-3 rounded-lg border border-line p-4 font-semibold transition-colors hover:border-accent hover:text-accent-ink"
                >
                  <Icon Name={Other.Icon} Size={20} ClassName="shrink-0 text-accent" />
                  {Other.Title[Language]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaPanel Language={Language} Common={Common} Title={Copy.CtaTitle} Text={Copy.CtaText} />
    </>
  );
}
