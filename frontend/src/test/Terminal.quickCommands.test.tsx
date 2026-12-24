import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Terminal } from "../components/Terminal";
import { ToastProvider } from "../components/Toast";
import { getQuickCommands, saveQuickCommands, type Device } from "../api/client";

vi.mock("@xterm/xterm", () => ({
  Terminal: class {
    loadAddon() {}
    open() {}
    writeln() {}
    dispose() {}
  },
}));
vi.mock("@xterm/addon-fit", () => ({
  FitAddon: class { fit() {} },
}));
vi.mock("@xterm/addon-web-links", () => ({
  WebLinksAddon: class {},
}));
vi.mock("../api/client", async (importOriginal) => ({
  ...await importOriginal<typeof import("../api/client")>(),
  getQuickCommands: vi.fn(),
  saveQuickCommands: vi.fn().mockResolvedValue(undefined),
  openSession: vi.fn(() => new Promise(() => {})),
}));

const device: Device = {
  id: 1,
  name: "Server",
  hostname: "example.com",
  port: 22,
  username: "user",
  auth_type: "password",
  connection_type: "ssh",
  created_at: "",
  updated_at: "",
};

const commands = Array.from({ length: 31 }, (_, index) => ({
  id: `id-${index}`,
  label: `Label ${index}`,
  command: `echo ${index}`,
}));

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("ResizeObserver", class {
    observe() {}
    disconnect() {}
  });
  vi.mocked(getQuickCommands).mockResolvedValue(commands);
});

afterEach(() => vi.unstubAllGlobals());

describe("Terminal quick commands", () => {
  it("adds and saves a 32nd command but prevents adding a 33rd", async () => {
    render(<ToastProvider><Terminal device={device} /></ToastProvider>);
    await screen.findByText("Label 30");
    fireEvent.click(screen.getByTitle("Configure quick commands"));
    fireEvent.click(screen.getByTitle("Add quick command"));
    expect(screen.getByText("Quick Commands (32/32)")).toBeInTheDocument();
    expect(screen.getByTitle("Add quick command")).toBeDisabled();

    fireEvent.change(screen.getAllByPlaceholderText("Label")[31], { target: { value: "Last" } });
    fireEvent.change(screen.getAllByPlaceholderText("Command")[31], { target: { value: "uptime" } });
    fireEvent.click(screen.getByText("Save"));
    await waitFor(() => expect(saveQuickCommands).toHaveBeenCalledWith(
      device.id,
      expect.arrayContaining([expect.objectContaining({ label: "Last", command: "uptime" })]),
    ));
    expect(vi.mocked(saveQuickCommands).mock.calls[0][1]).toHaveLength(32);
    expect(await screen.findByText("Last")).toBeInTheDocument();
  });
});
