'use client'
import React from 'react'
import ConnectionCard from './_components/connection-card'

const mockConnections = [
  { title: 'Google Drive', image: '/googleDrive.png', connected: true },
  { title: 'Notion', image: '/notion.png', connected: true },
  { title: 'Slack', image: '/slack.png', connected: false },
  { title: 'Discord', image: '/discord.png', connected: false },
]

const ConnectionsPage = () => {
  return (
    <div className="p-8 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {mockConnections.map(conn => (
        <ConnectionCard key={conn.title} title={conn.title} image={conn.image} connected={conn.connected} />
      ))}
    </div>
  )
}

export default ConnectionsPage
