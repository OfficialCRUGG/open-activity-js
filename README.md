<div align="center">
<img src="./.github/assets/open-activity.png" alt="Open Activity Logo" height="85">
</div>

# Open Activity for Node.js

> [!IMPORTANT]
> As some final polishing is still being done and the library still needs to be tested on Linux and macOS, the packages are currently not yet released on npm.

Open Activity is a library for easily interacting with Discord's API to show Activities (Rich Presence) in Node.js applications.

Open Activity supports all modern features including the `name` field to override the application's name, the `status_display_type` field to decide which field is shown in the status (especially useful for media-related activities), and support for activity types other than just "Playing".

## Status

Currently, Open Activity has only been tested on Windows. Linus and macOS will be tested in the future.

Beyond that, this library is not battle-tested yet, so expect some bugs and unhandled edge cases. If you encounter any issues, please open an Issue.

## Installation

```bash
npm install open-activity
yarn add open-activity
pnpm add open-activity
bun install open-activity
```

## Usage

1\. Initialize an IPC transport

```ts
const transport = new IpcTransport();
```

2\. Create a Rich Presence client with your application's client ID and the transport

```ts
const client = new RichPresenceClient("your-client-id", transport);
```

3\. Start the client to connect to Discord

```ts
client.start();
```

4\. Set an activity to display it on your profile

```ts
client.setActivity({
  name: "Demo",
  type: ActivityType.Playing,
});
```

### Full Example

```ts
import {
  IpcTransport,
  RichPresenceClient,
  type Activity,
  type ActivityType,
  type ActivityStatusDisplayType
} from "open-activity";

const transport = new IpcTransport();
const client = new RichPresenceClient("your-client-id", transport, {
  debugLogging: true,
});

client.start();

const activity: Activity = {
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
    large_image: "https://raw.githubusercontent.com/OfficialCRUGG/open-activity-js/refs/heads/main/.github/assets/open-activity.png",
    large_text: "Large Image Text",
    large_url: "https://github.com/OfficialCRUGG/open-activity-js",
    small_image: "https://raw.githubusercontent.com/OfficialCRUGG/open-activity-js/refs/heads/main/.github/assets/open-activity.png",
    small_text: "Small Image Text",
    small_url: "https://github.com/OfficialCRUGG/open-activity-js",
  },
  buttons: [
    {
      label: "View on GitHub",
      url: "https://github.com/OfficialCRUGG/open-activity-js"
    }
  ]
}

client.setActivity(activity);
```
