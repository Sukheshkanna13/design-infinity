import Image from 'next/image';
import styles from './Media.module.css';

type Props = {
  src?: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  /** Shown when there is no photograph yet. */
  label?: string;
};

/** Fills its (position: relative) parent. Renders a quiet placeholder until a photo exists. */
export default function Media({ src, alt = '', sizes = '100vw', priority, label = 'Photograph to come' }: Props) {
  if (!src) {
    return (
      <div className={styles.empty}>
        <span>{label}</span>
      </div>
    );
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={styles.img} />;
}
