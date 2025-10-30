import React from 'react'
import BillingDashboard from './_components/billing-dashboard'
import { CardBody, CardContainer, CardItem } from '@/components/global/3d-card'
import { CheckIcon } from 'lucide-react'

type Props = {
  searchParams?: { [key: string]: string | undefined }
}

const Billing = async (props: Props) => {
  const { session_id } = props.searchParams ?? {
    session_id: '',
  }

  if (session_id) {
    const user = {
      id: '123',
      email: 'test@test.com',
      name: 'Test User',
      tier: 'Free',
      credits: 'unlimited',
    }
    if (user) {
      return <BillingDashboard />
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="sticky top-0 z-[10] flex items-center justify-between border-b bg-background/50 p-6 text-4xl backdrop-blur-lg">
        <span>Billing</span>
      </h1>
      <BillingDashboard />

      {/* Pricing Cards Section */}
      <section className="mt-10 flex flex-wrap items-center justify-center flex-col md:flex-row gap-8">
        <CardContainer className="inter-var ">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full md:!w-[350px] h-auto rounded-xl p-6 border">
            <CardItem translateZ="50" className="text-xl font-bold text-neutral-600 dark:text-white ">
              Hobby
              <h2 className="text-6xl ">$0</h2>
            </CardItem>
            <CardItem translateZ="60" className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300">
              Get a glimpse of what our software is capable of. Just a heads
              up {"you'll"} never leave us after this!
              <ul className="my-4 flex flex-col gap-2">
                <li className="flex items-center gap-2">
                  <CheckIcon />3 Free automations
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon />
                  100 tasks per month
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon />
                  Two-step Actions
                </li>
              </ul>
            </CardItem>
            <div className="flex justify-between items-center mt-8">
              <CardItem translateZ={20} as="button" className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white">
                Try now →
              </CardItem>
              <CardItem translateZ={20} as="button" className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold">
                Get Started Now
              </CardItem>
            </div>
          </CardBody>
        </CardContainer>

        <CardContainer className="inter-var ">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-[#E2CBFF] border-black/[0.1] w-full md:!w-[350px] h-auto rounded-xl p-6 border">
            <CardItem translateZ="50" className="text-xl font-bold text-neutral-600 dark:text-white ">
              Pro Plan
              <h2 className="text-6xl ">$29</h2>
            </CardItem>
            <CardItem translateZ="60" className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300">
              Get a glimpse of what our software is capable of. Just a heads
              up {"you'll"} never leave us after this!
              <ul className="my-4 flex flex-col gap-2">
                <li className="flex items-center gap-2">
                  <CheckIcon />3 Free automations
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon />
                  100 tasks per month
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon />
                  Two-step Actions
                </li>
              </ul>
            </CardItem>
            <div className="flex justify-between items-center mt-8">
              <CardItem translateZ={20} as="button" className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white">
                Try now →
              </CardItem>
              <CardItem translateZ={20} as="button" className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold">
                Get Started Now
              </CardItem>
            </div>
          </CardBody>
        </CardContainer>

        <CardContainer className="inter-var ">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-neutral-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full md:!w-[350px] h-auto rounded-xl p-6 border">
            <CardItem translateZ="50" className="text-xl font-bold text-neutral-600 dark:text-white ">
              Unlimited
              <h2 className="text-6xl ">$99</h2>
            </CardItem>
            <CardItem translateZ="60" className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300">
              Get a glimpse of what our software is capable of. Just a heads
              up {"you'll"} never leave us after this!
              <ul className="my-4 flex flex-col gap-2">
                <li className="flex items-center gap-2">
                  <CheckIcon />3 Free automations
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon />
                  100 tasks per month
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon />
                  Two-step Actions
                </li>
              </ul>
            </CardItem>
            <div className="flex justify-between items-center mt-8">
              <CardItem translateZ={20} as="button" className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white">
                Try now →
              </CardItem>
              <CardItem translateZ={20} as="button" className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold">
                Get Started Now
              </CardItem>
            </div>
          </CardBody>
        </CardContainer>
      </section>
    </div>
  )
}

export default Billing
