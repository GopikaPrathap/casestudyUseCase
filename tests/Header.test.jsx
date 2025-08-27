import { render, screen } from "@testing-library/react";
import Header from "../src/components/Header";
import { describe, test } from "vitest";
describe("Header component",()=>{
    test('renders app bar with title',()=>{
    render(<Header/>)
    expect(screen.getByText(/students dashboard/i)).toBeInTheDocument()
})
})
