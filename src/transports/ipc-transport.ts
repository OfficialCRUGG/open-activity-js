import * as path from "path";
import { AbstractTransport } from "./abstract-transport.js";
import * as net from "net";

export class IpcTransport extends AbstractTransport {
  private socket?: net.Socket;
  private debugLogging: boolean = false;

  private getIpcPath(): string {
    if (process.platform === "win32") {
      return "\\\\?\\pipe\\discord-ipc-0";
    }

    const runtime =
      process.env.XDG_RUNTIME_DIR ||
      process.env.TMPDIR ||
      process.env.TMP ||
      "/tmp";

    return path.join(runtime, "discord-ipc-0");
  }

  private encodeMessage(opcode: number, payload: unknown): Buffer {
    const json = Buffer.from(JSON.stringify(payload), "utf8");
    const buffer = Buffer.alloc(8 + json.length);

    buffer.writeInt32LE(opcode, 0);
    buffer.writeInt32LE(json.length, 4);
    json.copy(buffer, 8);

    return buffer;
  }

  private decodeMessage(buffer: Buffer): { opcode: number; payload: any } {
    const opcode = buffer.readInt32LE(0);
    const length = buffer.readInt32LE(4);
    const json = buffer.slice(8, 8 + length).toString("utf8");
    const payload = JSON.parse(json);
    return { opcode, payload };
  }

  async connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.socket = net.createConnection(this.getIpcPath());

      this.socket.once("connect", () => {
        this.connected = true;
        this.emit("connect");
        resolve();
      });

      this.socket.on("data", (data) => {
        this.emit("data", data);
      });

      this.socket.on("close", () => {
        this.connected = false;
        this.emit("close");
      });

      this.socket.on("error", (error) => {
        this.emit("error", error);
        reject(error);
      });
    });
  }

  sendBuffer(buffer: Buffer): void {
    if (!this.socket || !this.connected) return;
    this.socket.write(buffer);
    if (this.debugLogging) {
      console.debug("Sent IPC Buffer:", this.decodeMessage(buffer));
    }
  }

  send(opcode: number, payload: unknown): void {
    const message = this.encodeMessage(opcode, payload);
    this.sendBuffer(message);
  }

  close(): void {
    this.socket?.destroy();
  }

  enableDebugLogging(): void {
    this.debugLogging = true;

    this.on("data", (data: Buffer) => {
      console.debug("Incoming IPC Data:", this.decodeMessage(data));
    });

    this.on("connect", () => {
      console.debug("IPC Transport Connected");
    });

    this.on("error", (error: Error) => {
      console.error("IPC Transport Error:", error);
    });

    this.on("close", () => {
      console.debug("IPC Transport Closed");
    });
  }
}
