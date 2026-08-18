/**
 * deepseek-harness-shortcut — DeepSeek Harness desktop launcher plugin.
 *
 * Registers the `/desktop-shortcut` command, which creates a Windows desktop
 * shortcut that starts (or just opens, when already running) the local DSH
 * web UI with one click.
 *
 * @module deepseek-harness-shortcut
 */

/** Plugin display name; also the row id used in cordis.patch.yml. */
export const name: "desktop-shortcut";

/** Services injected by this plugin. */
export const inject: ["commands"];

/** Default plugin configuration (merged under any user `config`). */
export interface DesktopShortcutConfig {
  /** Name of the shortcut file (without extension). Default: "DeepSeek Harness". */
  shortcutName?: string;
  /** URL the launcher opens once the service is up. Default: "http://127.0.0.1:3080". */
  url?: string;
  /** Port the launcher probes to decide start-vs-open. Default: 3080. */
  port?: number;
  /** Optional .ico/.exe/.dll icon path for the shortcut. */
  iconPath?: string;
  /** Directory the launcher script is written into (default: workspace). */
  launcherDir?: string;
  /** Working directory used by the launcher script. */
  workdir?: string;
  /** Command used to start the service. Default: "npx --yes @deepseek-ai/dsh web". */
  command?: string;
  /** Seconds the launcher waits for the service before giving up. Default: 30. */
  waitSeconds?: number;
}

export const DEFAULTS: Required<DesktopShortcutConfig>;

/** Result of a successful shortcut creation. */
export interface DesktopShortcutResult {
  /** Absolute path of the generated .bat launcher script. */
  scriptPath: string;
  /** Absolute path of the created .lnk shortcut. */
  shortcutPath: string;
  /** Resolved icon path, or "" when none was configured/found. */
  iconPath: string;
}

/** Write the launcher script and create the desktop shortcut (Windows only). */
export function createShortcut(config: Required<DesktopShortcutConfig>): Promise<DesktopShortcutResult>;

/** Render the smart launcher batch script from a resolved configuration. */
export function renderLauncherScript(config: Required<DesktopShortcutConfig>): string;

/** Cordis apply: register the `/desktop-shortcut` command. */
export function apply(ctx: any): void;
