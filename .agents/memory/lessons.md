# Lessons

Corrections the owner made, one per line, so they are not repeated. Written by sabry-kit (`lessons.py add`); editing by hand is fine, keep the line format.

- [2026-12-03] when: Writing industry or sector copy for the company website | wrong: Named a sector's own services as bullet points (contract drafting, case management) so the card read as if the company offers those services | right: The company only builds software: every sector card must say it is a system, app or platform built for that sector, never a service in that sector | files: src/Data/Industries.ts, src/I18n/**, content/blog/**
- [2026-12-03] when: Writing any price on the website (articles, service pages, FAQ answers) | wrong: Prices published with no update date and no warning that they change | right: Every place that states a price in EGP carries the shared price note (last updated year, guide prices, change with the economy): `<PriceNote />` in articles, `WithPriceNote` or `PRICE_NOTE` in data, all from `src/Data/Pricing.ts`; never retype the sentence | files: src/Data/Pricing.ts, content/blog/**, src/Data/Services/**, src/Data/Faqs.ts
