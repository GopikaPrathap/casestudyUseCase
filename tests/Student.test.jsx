import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import Student from "../src/components/Student"
import userEvent from "@testing-library/user-event"

const student={name:"Alice",grade:"A"}
describe("student component",()=>{
    it("renders student name and grade",()=>{
        render(<Student props={student}/>)
        const info=screen.getByTestId("student-info")
        expect(info).toHaveTextContent("Alice - A")
    })

    it('button renders',()=>{
        render(<Student props={student}/>)
       const button=screen.getByRole('button',{name:/mark attendance/i})
       expect(button).toBeInTheDocument();
    })

    it('renders the status and the status change to present when button hits',async()=>{
    render(<Student props={student}/>)
    const absent=screen.getByText(/status:absent/i)
    expect(absent).toBeInTheDocument()

    const button=screen.getByRole('button', {name: /Mark Attendance/i})
    await userEvent.click(button)

    const present=screen.getByText(/status:present/i)
    expect(present).toBeInTheDocument()

  })
})






