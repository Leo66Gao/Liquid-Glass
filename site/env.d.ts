declare module "virtual:props" {
  /** The props of every exported `Glass…Props`, read from the source. */
  const props: Record<string, import("./props").Prop[]>;
  export default props;
}
