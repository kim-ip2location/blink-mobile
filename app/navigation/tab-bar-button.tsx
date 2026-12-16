import React from "react"

import { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs"
import { PlatformPressable } from "@react-navigation/elements"

import { TAB_ICON_BOX } from "./tab-bar-icon"

/**
 * The navigator presses a tab with a borderless ripple of no set radius, which Android
 * sizes to the whole tab, and no fade on iOS. A header button presses with a borderless
 * 20dp ripple and fades to 0.3 on iOS. The tab takes the same feedback, with the ripple
 * sized to the selected circle so the press and the selection are the same shape.
 */
export const TAB_RIPPLE = { borderless: true, radius: TAB_ICON_BOX / 2 } as const
export const TAB_PRESS_OPACITY = 0.3

/** Built once, like the tab label, so the option keeps one identity across renders. */
export const renderTabBarButton = (props: BottomTabBarButtonProps) => (
  <PlatformPressable
    {...props}
    android_ripple={TAB_RIPPLE}
    pressOpacity={TAB_PRESS_OPACITY}
  />
)
