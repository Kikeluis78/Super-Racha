/** Type declarations for CSS module imports with ?url */

declare module "*.css?url" {
  const url: string;
  export default url;
}
