import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Brand from "@/components/Brand/Brand";
import Icon from "@/components/Icon";
import { navigation } from "@/config/navigation";
import { phoneHref, site } from "@/config/site";
import styles from "./Header.module.css";

export default function Header() {
  const { pathname } = useRouter();
  const [expanded, setExpanded] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const menuButton = useRef(null);
  const subButton = useRef(null);

  function close() {
    setExpanded(false);
    setSubOpen(false);
  }

  const header = useRef(null);
  useEffect(() => {
    if (!expanded && !subOpen) return;
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) close();
      else if (!subButton.current?.parentElement.contains(event.target))
        setSubOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [expanded, subOpen]);

  function onKeyDown(event) {
    if (event.key !== "Escape") return;
    if (subOpen) {
      setSubOpen(false);
      subButton.current.focus();
    } else if (expanded) {
      close();
      menuButton.current.focus();
    }
  }

  return (
    <header
      ref={header}
      className={styles.header}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          close();
      }}
    >
      <div className={styles.inner}>
        <Brand />
        <a
          className={styles.phone}
          href={phoneHref}
          aria-label={"Call " + site.phone}
        >
          <Icon name="phone" size={19} />
          <span>{site.phone}</span>
        </a>
        <button
          type="button"
          ref={menuButton}
          className={styles.toggle}
          aria-expanded={expanded}
          aria-controls="navigation"
          aria-label={expanded ? "Close navigation" : "Open navigation"}
          onClick={() => (expanded ? close() : setExpanded(true))}
        >
          <Icon name={expanded ? "close" : "menu"} size={24} />
        </button>
        <nav
          id="navigation"
          aria-label="Main"
          className={styles.nav}
          data-open={expanded}
        >
          {navigation.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className={styles.group}
                onBlur={(event) => {
                  if (
                    event.relatedTarget &&
                    !event.currentTarget.contains(event.relatedTarget)
                  )
                    setSubOpen(false);
                }}
              >
                <button
                  type="button"
                  ref={subButton}
                  aria-expanded={subOpen}
                  aria-controls="topics"
                  onClick={() => setSubOpen(!subOpen)}
                >
                  {item.label}
                  <Icon name="down" size={16} />
                </button>
                <div className={styles.topics} id="topics" hidden={!subOpen}>
                  {item.children.map((link) => (
                    <Link
                      href={link.href}
                      key={link.href}
                      onClick={close}
                      aria-current={pathname === link.href ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
