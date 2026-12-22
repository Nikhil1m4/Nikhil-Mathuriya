import { MarkdownAsync } from "react-markdown";
import rehypeExternalLinks from "rehype-external-links";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Code, Heading } from "@/components/ui/typography";
import { UTM_PARAMS } from "@/config/site";
import { externalLinkOptions } from "@/lib/external-link-options";
import { rehypeAddQueryParams } from "@/lib/rehype-add-query-params";

const components: React.ComponentProps<typeof MarkdownAsync>["components"] = {
  h1: (props) => <Heading as="h1" {...props} />,
  h2: (props) => <Heading as="h2" {...props} />,
  h3: (props) => <Heading as="h3" {...props} />,
  h4: (props) => <Heading as="h4" {...props} />,
  h5: (props) => <Heading as="h5" {...props} />,
  h6: (props) => <Heading as="h6" {...props} />,
  table: Table,
  thead: TableHeader,
  tbody: TableBody,
  tr: TableRow,
  th: TableHead,
  td: TableCell,
  code: Code,
};

export function MDX({ code }: { code: string }) {
  return (
    <MarkdownAsync
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[
        rehypeRaw,
        [rehypeExternalLinks, externalLinkOptions],
        rehypeSlug,
        [rehypeAddQueryParams, UTM_PARAMS],
      ]}
      components={components}
    >
      {code}
    </MarkdownAsync>
  );
}
