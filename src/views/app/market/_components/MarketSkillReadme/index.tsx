import Markdown from '@/components/base/Markdown';

import type { MarketSkillReadmeProps } from './index.type';
import styles from './style.module.scss';

function MarketSkillReadme({ content }: MarketSkillReadmeProps) {
  return (
    <div className={styles.wrap}>
      <Markdown content={content} linkMode="external" />
    </div>
  );
}

export default MarketSkillReadme;
