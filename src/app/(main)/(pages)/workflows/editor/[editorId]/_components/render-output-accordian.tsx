
import { EditorState } from '@/providers/editor-provider'
import React from 'react'
import { AccordionContent } from '@/components/ui/accordion'
type Props = {
  state: EditorState
}

const RenderOutputAccordion = ({ state }: Props) => {
  return (    
    <AccordionContent>
      <div>
        <h1>Output Accordion</h1>
      </div>
    </AccordionContent>
  )
}

export default RenderOutputAccordion
