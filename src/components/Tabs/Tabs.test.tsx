import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Tabs from "./Tabs";
import { describe, expect, it } from "vitest";

const mockTabsList = [
    {
        label: "Tab1",
        content: <div>Tab 1 Content</div>
    },
    {
        label: "Tab2",
        content: <div>Tab 2 Content</div>
    },
    {
        label: "Tab3",
        content: <div>Tab 3 Content</div>
    }
]

describe("Tabs Componet", () => {
    it("renders all tabs buttons", () => {
        render(<Tabs tabs={mockTabsList} />);
        expect(screen.getByText("Tab1")).toBeInTheDocument();
        expect(screen.getByText("Tab2")).toBeInTheDocument();
        expect(screen.getByText("Tab3")).toBeInTheDocument();
    })
    it("first tab selected by default", () => {
        render(<Tabs tabs={mockTabsList} />);
        expect(screen.getByText("Tab 1 Content")).toBeInTheDocument()
    })
    it("onclick of tab shows its content", () => {
        render(<Tabs tabs={mockTabsList} />);
        const tab2 = screen.getByText("Tab2");
        fireEvent.click(tab2);
        expect(screen.getByText("Tab 2 Content")).toBeInTheDocument()
    })
    it("onClick of ArrowRight navigates to next tab", () => {
        render(<Tabs tabs={mockTabsList} />);
        const container = screen.getByRole("tablist");
        expect(screen.getByText("Tab 1 Content")).toBeInTheDocument();
        fireEvent.keyDown(container, { key: "ArrowRight" });
        expect(screen.getByText("Tab 2 Content")).toBeInTheDocument();
        fireEvent.keyDown(container, { key: "ArrowRight" });
        expect(screen.getByText("Tab 3 Content")).toBeInTheDocument()
    })
    it("onClick of ArrowLeft navigates to previous tab", () => {
        render(<Tabs tabs={mockTabsList} />);
        const container = screen.getByRole("tablist");
    
        fireEvent.keyDown(container, { key: "ArrowRight" });
        fireEvent.keyDown(container, { key: "ArrowLeft" });
        expect(screen.getByText("Tab 1 Content")).toBeInTheDocument()
    })
})