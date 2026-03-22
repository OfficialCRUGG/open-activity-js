import { EventEmitter } from "node:events";

export abstract class AbstractTransport extends EventEmitter {
  protected connected = false;

  abstract connect(): Promise<void>;

  abstract sendBuffer(buffer: Buffer): void;

  abstract send(opcode: number, payload: unknown): void;

  abstract close(): void;

  abstract enableDebugLogging(): void;

  isConnected(): boolean {
    return this.connected;
  }
}
