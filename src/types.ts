export interface RichPresenceClientOptions {
  reconnectDelay?: number;
  debugLogging?: boolean;
}

export enum Opcode {
  Handshake = 0,
  Frame = 1,
}

/**
 * The type of activity being performed. This is either shown as an icon or as text as a suffix.
 */
export enum ActivityType {
  /**
   * Playing {name} (example: Playing Portal 2)
   */
  Playing = 0,
  /**
   * Listening to {name} (example: Listening to Spotify)
   */
  Listening = 2,
  /**
   * Watching {name} (example: Watching Crunchyroll)
   */
  Watching = 3,
  /**
   * Competing in {name} (example: Competing in Splatoon 3)
   */
  Competing = 5,
}

/**
 * Controls which field is displayed in the user's status text in the member or DM list.
 */
export enum ActivityStatusDisplayType {
  /**
   * examples: Listening to Spotify, Watching Crunchyroll
   */
  Name = 0,
  /**
   * examples: Listening to QUEEN BEE, Watching Oshi no Ko
   */
  State = 1,
  /**
   * examples: Listening to Mephisto, Watching Episode 6
   */
  Details = 2,
}

/**
 * Unix timestamps for start and/or end times
 */
export interface ActivityTimestamps {
  /**
   * Unix timestamp (in milliseconds) of when the activity started
   */
  start?: number;
  /**
   * Unix timestamp (in milliseconds) of when the activity will end
   */
  end?: number;
}

/**
 * Images for the presense, their hover text and what URLs are linked when clicking on them
 */
export interface ActivityAssets {
  /**
   * The key of the image asset or a URL for the large image
   */
  large_image?: string;
  /**
   * Text displayed when hovering over the large image
   */
  large_text?: string;
  /**
   * URL that is opened when clicking on the large image
   */
  large_url?: string;
  /**
   * The key of the image asset or a URL for the small image
   */
  small_image?: string;
  /**
   * Text displayed when hovering over the small image
   */
  small_text?: string;
  /**
   * URL that is opened when clicking on the small image
   */
  small_url?: string;
}

/**
 * Buttons for the Rich Presence, shown as a clickable link next to the activity. Max 2.
 */
export interface ActivityButton {
  /**
   * Text shown on the button (1-31 characters)
   */
  label: string;
  /**
   * URL opened when clicking the button (1-512 characters)
   */
  url: string;
}

/**
 * The activity to be sent to Discord. This is what controls the Rich Presence of the user.
 */
export interface Activity {
  /**
   * The activity's name
   */
  name?: string;
  /**
   * The activity's type
   */
  type?: ActivityType;
  /**
   * Unix timestamps for start and/or end times
   */
  timestamps?: ActivityTimestamps;
  /**
   * Controls which field is displayed in the user's status text in the member or DM list.
   */
  status_display_type?: ActivityStatusDisplayType;
  /**
   * What the user is currently doing (first line)
   */
  details?: string;
  /**
   * URL that is linked when clicking on the details text
   */
  details_url?: string;
  /**
   * Users current status (second line)
   */
  state?: string;
  /**
   * URL that is linked when clicking on the state text
   */
  state_url?: string;
  /**
   * Images for the presense, their hover text and what URLs are linked when clicking on them
   */
  assets?: ActivityAssets;
  /**
   * Custom buttons shown in the Rich Presence (max 2)
   */
  buttons?: [] | [ActivityButton] | [ActivityButton, ActivityButton];
}
