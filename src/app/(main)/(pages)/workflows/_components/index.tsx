import React from 'react'
import Workflow from './workflow'
import MoreCredits from './more-creadits'

type Props = {}

// Mock some workflow data
const workflows = [
  { id: 'wf_1', name: 'Sample Workflow 1', description: 'Description 1', publish: false },
  { id: 'wf_2', name: 'Sample Workflow 2', description: 'Description 2', publish: true },
];

const WorkflowIndex: React.FC<Props> = () => {
  return (
    <div>
      <MoreCredits />
      <div className="mt-6 grid gap-4">
        {workflows.map(wf => (
          <Workflow key={wf.id} id={wf.id} name={wf.name} description={wf.description} publish={wf.publish} />
        ))}
      </div>
    </div>
  )
}

export default WorkflowIndex
