import { ArrowUpRight } from "lucide-react";
import { profile as p } from "@/data/profile";
import { Preferences } from "./Preferences";
export function Footer() {
  const mail = "mailto:" + p.email;
  return (
    <footer id="contact">
      <div className="contact">
        <h2>
          <span className="mask">
            <span>Let’s build</span>
          </span>{" "}
          <span className="mask">
            <span>
              together.{" "}
              <a aria-label="Email me" href={mail}>
                <ArrowUpRight />
              </a>
            </span>
          </span>
        </h2>
        <svg aria-hidden className="wave" viewBox="0 0 724 240">
          {Array.from({ length: 30 }, (_, i) => (
            <path
              key={i}
              d={`M0 235 C220 ${100 + i * 5} 260 ${245 - i * 2} 390 ${220 - i * 3} S520 ${-30 + i * 6} 740 ${12 + i * 5}`}
              fill="none"
              stroke="#d0ff00"
              opacity={0.35 + i / 60}
              strokeWidth=".65"
            />
          ))}
        </svg>
      </div>
      <div className="bottom">
        <small>
          © {new Date().getFullYear()} {p.name}
        </small>
        <a href={mail}>Email ↗</a>
        <a href={p.linkedin}>LinkedIn ↗</a>
        <a href={p.github}>GitHub ↗</a>
        <a href="#top">
          Back to top <span>↑</span>
        </a>
      </div>
      <Preferences />
    </footer>
  );
}
