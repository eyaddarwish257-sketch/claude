import { DashboardLayout } from '@/components/DashboardLayout'
import { ConversationList } from '@/components/ConversationList'

export default function Conversations() {
  return (
    <DashboardLayout>
      <ConversationList />
    </DashboardLayout>
  )
}
