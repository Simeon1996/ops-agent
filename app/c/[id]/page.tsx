import { AppShell } from "@/components/shell/AppShell";
import { Conversation } from "@/components/convo/Conversation";

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <AppShell>
      <Conversation id={id} />
    </AppShell>
  );
}
