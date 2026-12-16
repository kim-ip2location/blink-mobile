import React from "react"
import { Text } from "react-native"

import { PlatformPressable } from "@react-navigation/elements"

import { renderTabBarButton } from "@app/navigation/tab-bar-button"

// PlatformPressable reads the navigation theme, so the element is checked as returned
// rather than rendered outside a NavigationContainer.
const button = () =>
  renderTabBarButton({
    "testID": "Map",
    "aria-label": "Map",
    "aria-selected": true,
    "role": "tab",
    // What BottomTabItem hands every tab, and what the button must replace.
    "android_ripple": { borderless: true },
    "pressOpacity": 1,
    "children": <Text>Map</Text>,
  }) as React.ReactElement<React.ComponentProps<typeof PlatformPressable>>

describe("renderTabBarButton", () => {
  it("is the navigator's own PlatformPressable", () => {
    expect(button().type).toBe(PlatformPressable)
  })

  it("presses with a borderless 16dp ripple, the size of the selected circle", () => {
    expect(button().props.android_ripple).toEqual({ borderless: true, radius: 16 })
  })

  it("fades to 0.3 on iOS, like a header button", () => {
    expect(button().props.pressOpacity).toBe(0.3)
  })

  it("passes the navigator's accessibility props, test id and children through", () => {
    expect(button().props).toMatchObject({
      "testID": "Map",
      "aria-label": "Map",
      "aria-selected": true,
      "role": "tab",
    })
    expect(button().props.children).toBeTruthy()
  })
})
