import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Tabs from "./Tabs";
import { describe, expect, it } from "vitest";

const mockTabsList = [
    {
        id:1,
        label: "Tab1",
        content: <div>Tab 1 Content</div>
    },
    {
        id: 2,
        label: "Tab2",
        content: <div>Tab 2 Content</div>
    },
    {
        id:3,
        label: "Tab3",
        content: <div>Tab 3 Content</div>
    }
]

describe("Tabs Componet", () => {
    it("renders all tabs buttons", () => {
        render(<Tabs tabs={mockTabsList} />);
        expect(screen.getByTestId("tab-button-1")).toBeInTheDocument();
        expect(screen.getByTestId("tab-button-2")).toBeInTheDocument();
        expect(screen.getByTestId("tab-button-3")).toBeInTheDocument();
    })
    it("first tab selected by default", () => {
        render(<Tabs tabs={mockTabsList} />);
        expect(screen.getByTestId("tab-1-content")).toBeInTheDocument()
    })
    it("onclick of tab shows its content", () => {
        render(<Tabs tabs={mockTabsList} />);
        const tab2 = screen.getByTestId("tab-button-1");
        fireEvent.click(tab2);
        expect(screen.getByTestId("tab-1-content")).toBeInTheDocument()
    })
    it("onClick of ArrowRight navigates to next tab", () => {
        render(<Tabs tabs={mockTabsList} />);
        const container = screen.getByRole("tablist");
        expect(screen.getByTestId("tab-1-content")).toBeInTheDocument();
        fireEvent.keyDown(container, { key: "ArrowRight" });
        expect(screen.getByTestId("tab-2-content")).toBeInTheDocument();
        fireEvent.keyDown(container, { key: "ArrowRight" });
        expect(screen.getByTestId("tab-3-content")).toBeInTheDocument()
    })
    it("onClick of ArrowLeft navigates to previous tab", () => {
        render(<Tabs tabs={mockTabsList} />);
        const container = screen.getByRole("tablist");
    
        fireEvent.keyDown(container, { key: "ArrowRight" });
        fireEvent.keyDown(container, { key: "ArrowLeft" });
        expect(screen.getByTestId("tab-1-content")).toBeInTheDocument()
    })
})