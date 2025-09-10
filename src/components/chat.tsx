'use client';

import { getAiResponse, getInitialTopicsAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { ArrowUp, Bot, Sparkles, User } from 'lucide-react';
import React, { useEffect, useRef, useState, useTransition } from 'react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Loader } from './loader';
import type { Message } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ScrollArea } from './ui/scroll-area';

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [initialTopics, setInitialTopics] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchTopics = async () => {
      const topics = await getInitialTopicsAction();
      setInitialTopics(topics);
    };
    fetchTopics();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const submitQuery = (query: string) => {
    const userMessage: Message = {
      id: `${Date.now()}-user`,
      role: 'user',
      content: query,
    };
    const loadingMessage: Message = {
      id: `${Date.now()}-loading`,
      role: 'loading',
      content: <Loader />,
    };

    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    
    startTransition(async () => {
      const response = await getAiResponse(query);
      const assistantMessage: Message = {
        id: `${Date.now()}-assistant`,
        role: 'assistant',
        content: response,
      };
      setMessages((prev) => [
        ...prev.filter((msg) => msg.role !== 'loading'),
        assistantMessage,
      ]);
    });
  }

  const handleSubmit = (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    if (!input.trim()) return;
    submitQuery(input);
    setInput('');
  };

  const handleTopicClick = (topic: string) => {
    submitQuery(topic);
  };

  return (
    <div className="flex h-full flex-col">
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 space-y-6">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <Card className="max-w-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-2 font-headline">
                    <Sparkles className="text-primary" />
                    Start a Conversation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-muted-foreground">
                    Ask me anything about public health, or select one of the topics below to get started.
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {initialTopics.length > 0 ? initialTopics.map((topic, i) => (
                      <Button
                        key={i}
                        variant="outline"
                        className="h-auto whitespace-normal text-left justify-start"
                        onClick={() => handleTopicClick(topic)}
                      >
                        {topic}
                      </Button>
                    )) : Array(4).fill(0).map((_, i) => <div key={i} className="h-10 animate-pulse bg-muted rounded-md" />)}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={cn('flex items-start gap-4', {
                  'justify-end': message.role === 'user',
                })}
              >
                {message.role !== 'user' && (
                  <Avatar className="h-9 w-9 border border-primary/20">
                    <AvatarFallback className="bg-primary/10">
                      <Bot size={20} className="text-primary" />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-[80%] rounded-xl p-3 px-4 text-sm whitespace-pre-wrap',
                    {
                      'bg-primary text-primary-foreground rounded-br-none': message.role === 'user',
                      'bg-card rounded-bl-none': message.role !== 'user',
                    }
                  )}
                >
                  {message.content}
                </div>
                {message.role === 'user' && (
                  <Avatar className="h-9 w-9">
                    <AvatarFallback>
                      <User size={20} />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      <div className="border-t bg-background/95 p-4 backdrop-blur-sm">
        <form onSubmit={handleSubmit} className="relative mx-auto max-w-2xl">
          <Textarea
            value={input}
            onChange={handleInputChange}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder="Ask about symptoms, prevention, or treatment..."
            className="min-h-[48px] resize-none rounded-2xl pr-14"
            disabled={isPending}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute bottom-2.5 right-2.5 h-9 w-9 rounded-full"
            disabled={!input.trim() || isPending}
            aria-label="Send message"
          >
            <ArrowUp size={20} />
          </Button>
        </form>
      </div>
    </div>
  );
}
