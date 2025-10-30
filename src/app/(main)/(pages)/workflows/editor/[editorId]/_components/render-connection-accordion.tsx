'use client'
import React, { useState } from 'react'
import ConnectionCard from '@/app/(main)/(pages)/connections/_components/connection-card'
import { AccordionContent } from '@/components/ui/accordion'
import MultipleSelector from '@/components/ui/multiple-selector'

  const dummySlackChannels = [
  {
    value: 'general',
    label: 'General',
  },
  {
    value: 'random',
    label: 'Random',
  },
]

const RenderConnectionAccordion = ({
  connection,
  state,
}: {
  connection: any
  state: any
}) => {
  const {
    title,
    image,
    description,
    alwaysTrue,
    slackSpecial,
  } = connection

  const [selectedSlackChannels, setSelectedSlackChannels] = useState<any[]>([])  
  const isConnected = true

  return (
    <AccordionContent key={title}>
      {state.editor.selectedNode.data.title === title && (
        <>
          <ConnectionCard
            title={title}
            icon={image}
            description={description}
            type={title}
            connected={{ [title]: isConnected }}
          />
          {slackSpecial && isConnected && (
            <div className="p-6">
              {dummySlackChannels?.length ? (
                <>
                  <div className="mb-4 ml-1">
                    Select the slack channels to send notification and messages:
                  </div>
                  <MultipleSelector
                    value={selectedSlackChannels}
                    onChange={setSelectedSlackChannels}
                    defaultOptions={dummySlackChannels}
                    placeholder="Select channels"
                    emptyIndicator={
                      <p className="text-center text-lg leading-10 text-gray-600 dark:text-gray-400">
                        no results found.
                      </p>
                    }
                  />
                </>
              ) : (
                'No Slack channels found. Please add your Slack bot to your Slack channel'
              )}
            </div>
          )}
        </>
      )}
    </AccordionContent>
  )
}

export default RenderConnectionAccordion
