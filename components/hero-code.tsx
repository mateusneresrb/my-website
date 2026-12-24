import { Fragment, type ReactNode } from "react";

export type Endpoint = "now" | "stack" | "resume";

export const endpoints: Endpoint[] = ["now", "stack", "resume"];

const method = (path: Endpoint, returnType: string, body: string): ReactNode[] => [
  <>
    {"  @GetMapping("}
    <i>{`"/${path}"`}</i>)
  </>,
  <>
    {"  "}
    <b>public</b> {`${returnType} ${path}() {`}
  </>,
  <>
    {"    "}
    <b>return</b> {body}
  </>,
  "  }",
  "}",
];

const classHeader: ReactNode[] = [
  "@RestController",
  <>
    @RequestMapping(<i>{'"/mateus"'}</i>)
  </>,
  <>
    <b>public class</b> {"MateusController {"}
  </>,
  "",
];

export const source: Record<Endpoint, ReactNode[]> = {
  now: [...classHeader, ...method("now", "List<Job>", "jobs.current();")],
  stack: [...classHeader, ...method("stack", "List<Tool>", "tools.favorites();")],
  resume: [...classHeader, ...method("resume", "Resume", "jobs.sinceTheBeginning();")],
};

const job = (company: string, since: number, before: string, after: string) => (
  <>
    {`${before}{ `}
    <i>{'"at"'}</i>: <i>{`"${company}"`}</i>, <i>{'"since"'}</i>: {`${since} }${after}`}
  </>
);

const list = (names: string[], before: string, after: string) => (
  <>
    {before}
    {names.map((name, index) => (
      <Fragment key={name}>
        <i>{`"${name}"`}</i>
        {index < names.length - 1 ? ", " : after}
      </Fragment>
    ))}
  </>
);

const year = (value: number, company: string, before: string, after: string) => (
  <>
    {before}
    <i>{`"${value}"`}</i>: <i>{`"${company}"`}</i>
    {after}
  </>
);

export const responses: Record<Endpoint, ReactNode[]> = {
  now: [job("PagBank", 2023, "[", ","), job("VDClip", 2024, " ", "]")],
  stack: [list(["Java", "Spring", "Kafka"], "[", ","), list(["Python", "AWS", "LLMs"], " ", "]")],
  resume: [
    year(2016, "Futurium", "{ ", ","),
    year(2019, "Upwork", "  ", ","),
    year(2020, "Turo", "  ", ","),
    year(2023, "PagBank", "  ", ","),
    year(2024, "VDClip", "  ", " }"),
  ],
};
