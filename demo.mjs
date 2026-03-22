import {
  IpcTransport,
  RichPresenceClient,
  ActivityType,
  ActivityStatusDisplayType,
} from "./dist/index.js";

const transport = new IpcTransport();
const client = new RichPresenceClient("1451294461085749400", transport, {
  debugLogging: true,
});

client.start();

const activity = {
  name: "Demo",
  type: ActivityType.Watching,
  timestamps: {
    start: Date.now(),
  },
  status_display_type: ActivityStatusDisplayType.Name,
  details: "Testing things",
  details_url: "https://github.com/OfficialCRUGG/open-activity-js",
  state: "Idle",
  state_url: "https://github.com/OfficialCRUGG",
  assets: {
    large_image:
      "https://raw.githubusercontent.com/OfficialCRUGG/open-activity-js/refs/heads/main/.github/assets/open-activity.png",
    large_text: "Large Image Text",
    large_url: "https://github.com/OfficialCRUGG/open-activity-js",
    small_image:
      "https://raw.githubusercontent.com/OfficialCRUGG/open-activity-js/refs/heads/main/.github/assets/open-activity.png",
    small_text: "Small Image Text",
    small_url: "https://github.com/OfficialCRUGG/open-activity-js",
  },
  buttons: [
    {
      label: "View on GitHub",
      url: "https://github.com/OfficialCRUGG/open-activity-js",
    },
  ],
};

client.setActivity(activity);
