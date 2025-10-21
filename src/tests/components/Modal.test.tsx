import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Modal } from "@/components/Modal/Modal";

describe("Modal", () => {
  it("renders children and close button", () => {
    const handleClose = vi.fn();
    render(
      <Modal onClose={handleClose}>
        <div>Content</div>
      </Modal>
    );
    expect(screen.getByText("Content")).toBeInTheDocument();
    fireEvent.click(screen.getByText("×"));
    expect(handleClose).toHaveBeenCalled();
  });

  it("closes on Escape key press", () => {
    const handleClose = vi.fn();
    render(<Modal onClose={handleClose}>Content</Modal>);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(handleClose).toHaveBeenCalled();
  });

  it("does not close when content clicked", () => {
    const handleClose = vi.fn();
    render(
      <Modal onClose={handleClose}>
        <div data-testid="inside">Inside</div>
      </Modal>
    );
    fireEvent.click(screen.getByTestId("inside"));
    expect(handleClose).not.toHaveBeenCalled();
  });
});
