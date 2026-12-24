import Image from "next/image";
import classClip from "@/assets/images/class-clip.jpg";
import classWide from "@/assets/images/class-wide.jpg";
import { waveform } from "@/content/cloud";
import type { Dictionary } from "@/content/en";
import styles from "./cloud.module.css";
import { Icon } from "./icon";

const wordTimes = ["0:12.1", "0:12.3", "0:12.8", "0:13.0", "0:13.3", "0:13.5", "0:13.6"];
const partProgress = [100, 72, 46];
const networks = ["youtube", "instagram", "tiktok", "facebook"];

type CloudScreensProps = { text: Dictionary["cloud"]["screens"]; active: number };

export const CloudScreens = ({ text, active }: CloudScreensProps) => (
  <div className={styles.screen}>
    <div hidden={active !== 0}>
      <div className={styles.queue}>
        {text.files.map((file, index) => (
          <p key={file} className={index === 0 ? styles.active : undefined}>
            <b>{file}</b>
            <span>{index === 0 ? text.inProgress : text.waiting}</span>
          </p>
        ))}
      </div>
    </div>
    <div hidden={active !== 1}>
      <div className={styles.waveform}>
        {waveform.map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
      <p className={styles.words}>
        {text.words.map((word, index) => (
          <span key={word}>
            <b>{word}</b>
            <small>{wordTimes[index]}</small>
          </span>
        ))}
      </p>
    </div>
    <div hidden={active !== 2}>
      <p className={`${styles.transcript} ${styles.centered}`}>
        {text.transcript.map((sentence, index) => (
          <span key={sentence} className={index === 1 ? styles.highlight : undefined}>
            {sentence}
          </span>
        ))}
      </p>
    </div>
    <div hidden={active !== 3}>
      <Image src={classWide} alt={text.faceAlt} sizes="(max-width: 1000px) 92vw, 620px" />
      <em />
      <u />
    </div>
    <div hidden={active !== 4}>
      <div className={styles.parts}>
        {text.parts.map((part, index) => (
          <p key={part}>
            <span>{part}</span>
            <i>
              <b style={{ width: `${partProgress[index]}%` }} />
            </i>
          </p>
        ))}
        <p className={styles.joined}>
          <span>{text.fullClip}</span>
          <i>
            {text.parts.map((part) => (
              <b key={part} />
            ))}
          </i>
        </p>
      </div>
    </div>
    <div hidden={active !== 5}>
      <div className={`${styles.published} ${styles.single}`}>
        <Image src={classClip} alt={text.clipAlt} sizes="200px" />
        <div>
          {networks.map((network) => (
            <Icon key={network} name={network} size={34} className={styles.network} />
          ))}
        </div>
      </div>
    </div>
  </div>
);
