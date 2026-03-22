import { AbstractTransport } from "./transports/abstract-transport.js";
import { Activity, RichPresenceClientOptions, Opcode } from "./types.js";

export class RichPresenceClient {
  private activity: Activity | null = null;
  private reconnectTimer?: NodeJS.Timeout;
  private reconnectDelayMs: number;

  constructor(
    private readonly clientId: string,
    private readonly transport: AbstractTransport,
    options: RichPresenceClientOptions = {},
  ) {
    this.transport.on("connect", () => this.onConnect());
    this.transport.on("close", () => this.reconnect());
    this.transport.on("error", () => this.reconnect());
    this.reconnectDelayMs = options.reconnectDelay || 5000;
    if (options.debugLogging) {
      this.transport.enableDebugLogging();
    }
  }

  async start(): Promise<void> {
    await this.transport.connect();
  }

  setActivity(activity: Activity): void {
    this.activity = activity;
    if (this.transport.isConnected()) this.updateActivity();
  }

  clearActivity(): void {
    this.activity = null;
    if (this.transport.isConnected()) this.updateActivity();
  }

  private onConnect(): void {
    this.transport.send(Opcode.Handshake, {
      v: 1,
      client_id: this.clientId,
    });

    if (this.activity) {
      setTimeout(() => this.updateActivity(), 500);
    }
  }

  updateActivity(): void {
    this.transport.send(Opcode.Frame, {
      cmd: "SET_ACTIVITY",
      nonce: Date.now().toString(),
      args: {
        pid: process.pid,
        activity: this.activity,
      },
    });
  }

  private reconnect(): void {
    if (this.reconnectTimer) return;

    this.reconnectTimer = setTimeout(async () => {
      this.reconnectTimer = undefined;
      try {
        await this.transport.connect();
      } catch {
        this.reconnect();
      }
    }, this.reconnectDelayMs);
  }
}
