import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  DOC_COVER,
  DOC_INTRO,
  DOC_SECTIONS,
  type DocBlock,
} from '../data/documentationData';
import { EMBLEM_IMAGE } from '../data/galleryData';
import { SafeImage } from './SafeImage';

function renderBlock(block: DocBlock, index: number) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={index} className="text-[15px] leading-relaxed text-[#3F3F46]">
          {block.leadBold ? (
            <>
              <strong className="font-semibold text-[#0A0A0C]">{block.leadBold}</strong>{' '}
              {block.text}
            </>
          ) : (
            block.text
          )}
        </p>
      );

    case 'subheading':
      return (
        <h3
          key={index}
          className="pt-3 font-display text-lg font-semibold tracking-tight text-[#0A0A0C]"
        >
          {block.text}
        </h3>
      );

    case 'bullets':
      return (
        <ul
          key={index}
          className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#3F3F46] marker:text-[#C2410C]"
        >
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );

    case 'ordered':
      return (
        <ol
          key={index}
          className="list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-[#3F3F46] marker:font-mono marker:text-sm marker:text-[#C2410C]"
        >
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      );

    case 'callout':
      return (
        <div
          key={index}
          className="rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] px-5 py-4 text-sm leading-relaxed text-[#27272A]"
        >
          {block.leadBold ? (
            <>
              <strong className="font-semibold text-[#0A0A0C]">{block.leadBold}</strong>{' '}
              {block.text}
            </>
          ) : (
            block.text
          )}
        </div>
      );

    case 'table':
      return (
        <div
          key={index}
          className="w-full overflow-x-auto rounded-xl border border-[#E4E4E7] bg-white"
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E4E4E7] bg-[#F4F4F5]">
                {block.headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    scope="col"
                    className="px-4 py-3 font-display text-xs font-semibold tracking-wide text-[#0A0A0C]"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E7]">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="align-top">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 leading-relaxed ${
                        cIdx === 0
                          ? 'font-medium text-[#0A0A0C] sm:w-[32%]'
                          : 'text-[#3F3F46]'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'code':
      return (
        <div
          key={index}
          className="w-full overflow-x-auto rounded-xl border border-[#E4E4E7] bg-[#F4F4F5]"
        >
          <pre className="p-4 font-mono text-[13px] leading-relaxed text-[#0A0A0C]">
            <code>{block.code}</code>
          </pre>
        </div>
      );
  }
}

export function DocumentationView() {
  const [tocOpen, setTocOpen] = useState(false);

  const handleJump = (sectionId: string) => {
    setTocOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="documentation" className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
      {/* Document cover with official Ind Scorpion logo at the top */}
      <div className="border-b border-[#E4E4E7] pb-12 text-center">
        <div className="mx-auto mb-6 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] p-3">
          <SafeImage
            src={EMBLEM_IMAGE.src}
            alt={EMBLEM_IMAGE.alt}
            loading="eager"
            fallbackTitle="Ind Scorpion Logo"
            className="h-full w-full object-contain"
          />
        </div>

        <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold tracking-tight text-[#0A0A0C]">
          {DOC_COVER.title}
        </h1>
        <p className="mt-2 font-display text-lg font-medium text-[#C2410C]">
          {DOC_COVER.subtitle}
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#52525B]">
          {DOC_COVER.lead}
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-sm text-[#3F3F46]">
          <strong className="font-semibold text-[#0A0A0C]">{DOC_COVER.basisLabel}</strong>{' '}
          {DOC_COVER.basisText}
        </p>
        <div className="mx-auto mt-6 max-w-2xl rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] px-5 py-4 text-left text-sm leading-relaxed text-[#27272A]">
          {DOC_COVER.callout}
        </div>
        <p className="mt-5 text-xs text-[#52525B]">{DOC_COVER.footerNote}</p>
      </div>

      {/* Main documentation layout: sticky TOC sidebar on desktop, collapsible on mobile */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA]">
            <button
              type="button"
              aria-expanded={tocOpen}
              aria-controls="doc-toc-list"
              onClick={() => setTocOpen((prev) => !prev)}
              className="flex min-h-[48px] w-full items-center justify-between px-5 py-3 text-left font-display text-sm font-semibold text-[#0A0A0C] lg:hidden cursor-pointer"
            >
              <span>Contents</span>
              {tocOpen ? (
                <ChevronUp className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
              )}
            </button>

            <h2 className="hidden border-b border-[#E4E4E7] px-5 py-3.5 font-display text-sm font-semibold text-[#0A0A0C] lg:block">
              Contents
            </h2>

            <nav
              id="doc-toc-list"
              aria-label="Table of contents"
              className={`${
                tocOpen ? 'block border-t border-[#E4E4E7]' : 'hidden'
              } lg:block lg:border-t-0 max-h-[65vh] overflow-y-auto px-3 py-3`}
            >
              <ol className="space-y-0.5 text-sm">
                {DOC_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleJump(section.id);
                      }}
                      className="flex items-baseline gap-2.5 rounded-lg px-2.5 py-2 text-[#52525B] hover:bg-[#EFEFF2] hover:text-[#0A0A0C] transition-colors"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#C2410C] shrink-0">
                        {section.number}.
                      </span>
                      <span className="leading-snug">{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </aside>

        <article className="lg:col-span-8 space-y-12 min-w-0">
          {/* How to read this document */}
          <section className="space-y-4 border-b border-[#E4E4E7] pb-10">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0C]">
              {DOC_INTRO.heading}
            </h2>
            {DOC_INTRO.paragraphs.map((paragraph, i) => (
              <p key={i} className="text-[15px] leading-relaxed text-[#3F3F46]">
                {paragraph}
              </p>
            ))}
            <div className="rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] px-5 py-4 text-sm leading-relaxed text-[#27272A]">
              <strong className="font-semibold text-[#0A0A0C]">
                {DOC_INTRO.calloutLead}
              </strong>{' '}
              {DOC_INTRO.calloutText}
            </div>
          </section>

          {/* All 19 sections */}
          {DOC_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 space-y-4 border-b border-[#E4E4E7] pb-10 last:border-b-0 last:pb-0"
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0C]">
                {section.number}. {section.title}
              </h2>
              {section.blocks.map((block, idx) => renderBlock(block, idx))}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
