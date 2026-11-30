// CSV files are imported as plain text (see the webpack rule in next.config.mjs).
declare module "*.csv" {
  const content: string;
  export default content;
}
