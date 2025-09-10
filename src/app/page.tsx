import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Chat } from '@/components/chat';
import { Icons } from '@/components/icons';

export default function Home() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b border-sidebar-border">
          <div className="flex items-center gap-2 p-2">
            <Icons.Logo className="size-8 text-primary" />
            <h1 className="text-xl font-headline font-semibold">HealthWise AI</h1>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-4">
          <p className="text-sm text-sidebar-foreground/80">
            Welcome! I'm your friendly AI assistant for public health information.
            Ask me anything about diseases, symptoms, or prevention.
          </p>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:justify-end">
          <SidebarTrigger className="sm:hidden" />
          <h2 className="text-lg font-semibold sm:hidden font-headline">Chat</h2>
        </header>
        <main className="flex flex-1 flex-col overflow-hidden">
          <Chat />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
