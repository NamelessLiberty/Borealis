"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconBell, IconSettings } from "@NamelessLiberty/hephaestus"
import { AppNotificationsSettings, type AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

function BorealisGeneralSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Borealis Settings</CardTitle>
        <CardDescription>Configure preferences for Borealis.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        No Borealis-specific settings configured yet.
      </CardContent>
    </Card>
  )
}

function BorealisNotificationsSettings() {
  return <AppNotificationsSettings appId="borealis" appName="Borealis" />
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: BorealisGeneralSettings,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <IconBell className="size-4" />,
    component: BorealisNotificationsSettings,
  },
]

export default settingsTabs
