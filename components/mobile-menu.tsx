"use client";

import { useRef } from "react";
import headerStyles from "./header.module.css";
import { Icon } from "./icon";
import styles from "./mobile-menu.module.css";

type MenuLink = { label: string; href: string; lang?: string };
type MobileMenuProps = { openLabel: string; closeLabel: string; links: MenuLink[] };

export const MobileMenu = ({ openLabel, closeLabel, links }: MobileMenuProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        className={`${headerStyles.icon} ${headerStyles.menuButton}`}
        aria-label={openLabel}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Icon name="menu" size={22} />
      </button>
      <dialog ref={dialog} className={styles.menu} aria-label={openLabel}>
        <button type="button" className={styles.close} aria-label={closeLabel} onClick={close}>
          <Icon name="x" size={24} />
        </button>
        <nav>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              lang={link.lang}
              hrefLang={link.lang}
              onClick={close}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </dialog>
    </>
  );
};
