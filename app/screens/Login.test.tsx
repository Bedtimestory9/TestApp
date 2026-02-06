import { render, fireEvent, act } from "@testing-library/react-native"
import Toast from "react-native-toast-message"

import { Login } from "./Login"

jest.mock("react-native-toast-message", () => ({
  show: jest.fn(),
}))

describe("Login screen", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("renders correctly", () => {
    const { getByText } = render(<Login />)
    expect(getByText("Enter PIN")).toBeTruthy()
  })

  it("fills dots when numbers are pressed", () => {
    const { getByTestId } = render(<Login />)

    fireEvent.press(getByTestId("dial-1"))
    fireEvent.press(getByTestId("dial-2"))

    expect(getByTestId("pin-dot-0").props["data-selected"]).toBe(true)

    expect(getByTestId("pin-dot-1").props["data-selected"]).toBe(true)
  })

  it("shows success toast for correct PIN", () => {
    const { getByTestId } = render(<Login />)

    ;[1, 2, 3, 4].forEach((n) => fireEvent.press(getByTestId(`dial-${n}`)))

    expect(Toast.show).toHaveBeenCalledWith(expect.objectContaining({ type: "success" }))
  })

  it("clears pin after incorrect input", () => {
    jest.useFakeTimers()

    const { getByTestId } = render(<Login />)

    ;[9, 9, 9, 9].forEach((n) => fireEvent.press(getByTestId(`dial-${n}`)))

    expect(getByTestId("pin-dot-3").props["data-selected"]).toBe(true)

    act(() => {
      jest.advanceTimersByTime(400)
    })

    expect(getByTestId("pin-dot-0").props["data-selected"]).toBe(false)
  })
})
