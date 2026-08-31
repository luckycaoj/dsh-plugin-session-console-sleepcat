/** Host half of dsh-plugin-session-console.
 *
 * This plugin is client-only: the row exists so the loader enables the web
 * client bundle (exports["./client"]) and scans it into the boot graph.
 * No host capabilities are contributed.
 *
 * @param {import('@deepseek-ai/cordis').Context} _ctx - host root context.
 */
export function apply(_ctx) {
  // no host capabilities
}
