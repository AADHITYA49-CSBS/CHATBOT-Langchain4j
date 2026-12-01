import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService, ChatMessage, ChatResponse } from './services/chat.service';

interface Conversation {
  id: string;
  title: string;
  timeLabel: string;
  messages: ChatMessage[];
}

interface SuggestionCard {
  icon: string;
  title: string;
  subtitle: string;
  prompt: string;
  colorClass: string;
  hoverClass: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent {
  @ViewChild('chatInputRef') chatInputRef?: ElementRef<HTMLTextAreaElement>;

  readonly mascotUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVm4NYqEOayyAIC3HhOVt64Nvx1vLtQBa_4OWrztviwhJoEjG73jAFniL184-nwGvz2ixAsdVmziXusEzJLPJ3xTPOoG2kfUZpniHPWvv7aZyv_AEmwKE0g8ZK2FKCei-ReAp-0zbeHn2c3YOhbsd397xvQy9JmE7voMrWKx8Yf0LjDkSAXEa1cepKj-srStg50H8lWaWsuepgP-AtKZ9E2IUB-WWylWkH2CcQiQOajycB3BRM9VW3Vg';
  mascotFallback = false;

  conversations: Conversation[] = [
    {
      id: 'conv-1',
      title: 'New chat',
      timeLabel: 'Now',
      messages: []
    },
    {
      id: 'conv-2',
      title: 'Product Roadmap Brainstorm',
      timeLabel: '2h',
      messages: [
        {
          id: 'm-2-1',
          sender: 'user',
          message: 'Can you suggest 3 key themes for our Q3 product roadmap?',
          timestamp: '1:15 PM'
        },
        {
          id: 'm-2-2',
          sender: 'bot',
          message: 'Here are 3 focused themes for Q3:\n1. Performance & Reliability — faster response times and zero-downtime releases.\n2. Self-Serve Onboarding — interactive templates so new teams get value in under 5 minutes.\n3. AI Workflow Copilots — smart summaries and one-click action items.',
          timestamp: '1:15 PM'
        }
      ]
    },
    {
      id: 'conv-3',
      title: 'Weekly Standup Summary',
      timeLabel: 'Yesterday',
      messages: []
    }
  ];

  activeConversationId = 'conv-1';
  newMessage = '';
  isLoading = false;
  showDrawer = true;
  mobileMenuOpen = false;
  toastText = '';
  toastVisible = false;
  private toastTimer?: ReturnType<typeof setTimeout>;

  readonly suggestions: SuggestionCard[] = [
    {
      icon: 'mail',
      title: 'Draft a friendly update',
      subtitle: 'Keep stakeholders aligned',
      prompt: 'Can you help me draft a friendly, concise project status update for my team?',
      colorClass: 'bg-cyan-50 text-cyan-600',
      hoverClass: 'hover:border-cyan-300 hover:bg-cyan-50/30'
    },
    {
      icon: 'summarize',
      title: 'Summarize weekly notes',
      subtitle: 'Turn bullet points into actions',
      prompt: 'Help me turn messy meeting notes into a clean summary with action items.',
      colorClass: 'bg-sky-50 text-sky-600',
      hoverClass: 'hover:border-cyan-300 hover:bg-cyan-50/30'
    },
    {
      icon: 'lightbulb',
      title: 'Brainstorm new ideas',
      subtitle: 'Explore creative concepts',
      prompt: 'Let\'s brainstorm 5 creative icebreaker ideas for our Friday team kickoff.',
      colorClass: 'bg-cyan-50 text-cyan-600',
      hoverClass: 'hover:border-cyan-300 hover:bg-cyan-50/30'
    },
    {
      icon: 'calendar_month',
      title: 'Plan tomorrow\'s priorities',
      subtitle: 'Structure a balanced day',
      prompt: 'Help me organize tomorrow\'s top 3 priorities with realistic time blocks.',
      colorClass: 'bg-teal-50 text-teal-600',
      hoverClass: 'hover:border-teal-300 hover:bg-teal-50/30'
    }
  ];

  readonly favoritePrompts: string[] = [
    'Draft a concise meeting recap with next steps',
    'Rephrase this email to sound warmer and clearer',
    'Generate 3 project kickoff milestones'
  ];

  readonly quickFollowUps: { icon: string; label: string; prompt: string }[] = [
    { icon: 'short_text', label: 'Make it shorter', prompt: 'Please make your previous response shorter and more concise.' },
    { icon: 'checklist', label: 'Turn into checklist', prompt: 'Convert your previous response into an actionable checklist.' },
    { icon: 'sentiment_satisfied', label: 'Add friendly tone', prompt: 'Rewrite that with an even warmer, upbeat tone.' }
  ];

  private chatService = inject(ChatService);

  get activeConversation(): Conversation {
    return this.conversations.find(c => c.id === this.activeConversationId) ?? this.conversations[0];
  }

  get messages(): ChatMessage[] {
    return this.activeConversation.messages;
  }

  selectConversation(id: string): void {
    this.activeConversationId = id;
    this.mobileMenuOpen = false;
  }

  startNewChat(): void {
    const newId = 'conv-' + Date.now();
    const newConv: Conversation = {
      id: newId,
      title: 'New Conversation',
      timeLabel: 'Now',
      messages: []
    };
    this.conversations = [newConv, ...this.conversations];
    this.activeConversationId = newId;
    this.newMessage = '';
    this.resetTextareaHeight();
    this.showToast('New conversation started');
    setTimeout(() => this.chatInputRef?.nativeElement.focus(), 50);
  }

  toggleDrawer(): void {
    this.showDrawer = !this.showDrawer;
  }

  useSuggestion(prompt: string): void {
    this.newMessage = prompt;
    this.autoResizeTextarea();
    setTimeout(() => this.chatInputRef?.nativeElement.focus(), 0);
  }

  sendPrompt(prompt: string): void {
    this.newMessage = prompt;
    this.send();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }

  autoResizeTextarea(): void {
    const el = this.chatInputRef?.nativeElement;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 144) + 'px';
  }

  private resetTextareaHeight(): void {
    const el = this.chatInputRef?.nativeElement;
    if (el) {
      el.style.height = 'auto';
    }
  }

  send(): void {
    const trimmedMessage = this.newMessage.trim();
    if (!trimmedMessage || this.isLoading) return;

    const conv = this.activeConversation;
    if (conv.messages.length === 0 && conv.title === 'New Conversation') {
      conv.title = trimmedMessage.length > 28 ? trimmedMessage.slice(0, 28) + '...' : trimmedMessage;
    }

    conv.messages.push({
      id: 'msg-' + Date.now(),
      message: trimmedMessage,
      sender: 'user',
      timestamp: this.formatTime()
    });

    this.newMessage = '';
    this.resetTextareaHeight();
    this.isLoading = true;
    this.scrollToBottom();

    this.chatService.sendMessage(trimmedMessage).subscribe({
      next: (response: ChatResponse) => {
        conv.messages.push({
          id: 'msg-' + (Date.now() + 1),
          message: response.response,
          sender: 'bot',
          timestamp: this.formatTime(),
          liked: null
        });
        this.isLoading = false;
        this.scrollToBottom();
      },
      error: (error: any) => {
        const errorMsg = error?.error?.error || error?.message || 'Unable to reach Gemini backend';
        conv.messages.push({
          id: 'msg-' + (Date.now() + 1),
          message: 'Error: ' + errorMsg,
          sender: 'bot',
          timestamp: this.formatTime(),
          isError: true
        });
        this.isLoading = false;
        this.scrollToBottom();
      }
    });
  }

  copyMessage(text: string): void {
    navigator.clipboard?.writeText(text).then(() => {
      this.showToast('Response copied to clipboard!');
    });
  }

  exportNotes(): void {
    if (this.messages.length === 0) {
      this.showToast('No messages to export yet');
      return;
    }
    const transcript = this.messages
      .map(m => `[${m.timestamp}] ${m.sender === 'user' ? 'You' : 'Dj'}: ${m.message}`)
      .join('\n\n');
    navigator.clipboard?.writeText(transcript).then(() => {
      this.showToast('Conversation notes copied!');
    });
  }

  giveFeedback(msg: ChatMessage, liked: boolean): void {
    msg.liked = msg.liked === liked ? null : liked;
    this.showToast(liked ? 'Thanks for the feedback!' : 'Feedback noted!');
  }

  showToast(message: string): void {
    this.toastText = message;
    this.toastVisible = true;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastVisible = false;
    }, 2200);
  }

  private formatTime(): string {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 50);
  }
}
