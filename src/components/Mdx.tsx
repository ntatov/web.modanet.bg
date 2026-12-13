import { evaluate } from "@mdx-js/mdx";
import type { ComponentProps } from "react";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";

/** Адреси в MDX, които водят към запитването (заменят се с вътрешния адрес). */
const INQUIRY_URLS = new Set(["https://modanet.bg", "https://modanet.bg/"]);

/**
 * Превръща MDX от content/blog в React на сървъра.
 * Коментарите {/* ... *\/} (бележките TODO) не се показват на страницата.
 */
export async function Mdx({ source, inquiryHref }: { source: string; inquiryHref: string }) {
  const { default: Content } = await evaluate(source, { ...runtime, remarkPlugins: [remarkGfm] });
  return (
    <div className="blog-prose">
      <Content
        components={{
          a: ({ href = "", ...rest }: ComponentProps<"a">) => {
            const target = INQUIRY_URLS.has(href) ? inquiryHref : href;
            const external = /^https?:/.test(target) && !target.startsWith("https://modanet.bg");
            return (
              <a
                href={target}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...rest}
              />
            );
          },
          table: (props: ComponentProps<"table">) => (
            <div className="blog-table">
              <table {...props} />
            </div>
          ),
        }}
      />
    </div>
  );
}
