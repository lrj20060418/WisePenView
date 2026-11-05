export interface MarketSkillAsideMetaItem {
  label: string;
  value: string;
}

export interface MarketSkillAsideLinkItem {
  label: string;
  href: string;
}

export interface MarketSkillAsideProps {
  metaTitle: string;
  linksTitle: string;
  metaItems: MarketSkillAsideMetaItem[];
  links: MarketSkillAsideLinkItem[];
}
