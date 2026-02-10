import { useState } from 'react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetGuestbookEntries, useAddGuestbookEntry } from './useGuestbook';
import { formatTimestamp, getEntryAuthorLabel, getEntryAvatarInitial, formatQuizScore } from './formatGuestbook';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, MessageSquare, Send, Trophy } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function GuestbookPage() {
  const { identity } = useInternetIdentity();
  const [message, setMessage] = useState('');
  
  const isAuthenticated = !!identity;
  
  const { data: entries = [], isLoading, error } = useGetGuestbookEntries();
  const addEntry = useAddGuestbookEntry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim() || !isAuthenticated) return;

    try {
      await addEntry.mutateAsync(message.trim());
      setMessage('');
    } catch (error) {
      console.error('Failed to post message:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-display font-bold text-foreground mb-3">
          Guestbook
        </h1>
        <p className="text-muted-foreground text-lg">
          Share your thoughts with the community
        </p>
      </div>

      {/* Message Composer */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Post a Message
          </CardTitle>
          <CardDescription>
            {isAuthenticated 
              ? 'Share your experience or leave a message for others'
              : 'Please sign in to post messages'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isAuthenticated ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="min-h-[100px] resize-none"
                maxLength={500}
                disabled={addEntry.isPending}
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {message.length}/500 characters
                </span>
                <Button
                  type="submit"
                  disabled={!message.trim() || addEntry.isPending}
                  className="gap-2"
                >
                  {addEntry.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Posting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Post Message
                    </>
                  )}
                </Button>
              </div>
            </form>
          ) : (
            <Alert>
              <AlertDescription>
                You need to sign in to post messages. Click the "Sign In" button in the header to get started.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Messages List */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Messages</CardTitle>
          <CardDescription>
            Messages update automatically every 3 seconds
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : error ? (
            <Alert variant="destructive">
              <AlertDescription>
                Failed to load messages. Please try again later.
              </AlertDescription>
            </Alert>
          ) : entries.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
              <p className="text-muted-foreground">
                No messages yet. Be the first to post!
              </p>
            </div>
          ) : (
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-4">
                {entries.map((entry, index) => (
                  <div
                    key={`${entry.user.toString()}-${entry.timestamp.toString()}-${index}`}
                    className="p-4 rounded-lg bg-secondary/30 border border-border/50 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-xs font-medium text-primary">
                            {getEntryAvatarInitial(entry)}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-foreground">
                              {getEntryAuthorLabel(entry)}
                            </p>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full">
                              <Trophy className="w-3 h-3" />
                              <span>{formatQuizScore(entry)}</span>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {formatTimestamp(entry.timestamp)}
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-foreground/90 whitespace-pre-wrap break-words">
                      {entry.message}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
