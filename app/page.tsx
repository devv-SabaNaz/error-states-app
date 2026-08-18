"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");

  const {
    messages,
    sendMessage,
    status,
    error,
    regenerate,
  } = useChat();

  const isLoading =
    status === "submitted" || status === "streaming";

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>,
  ) {
    e.preventDefault();

    const message = input.trim();

    if (!message || isLoading) {
      return;
    }

    setInput("");

    await sendMessage({
      text: message,
    });
  }

  function handleExample(text: string) {
    setInput(text);
  }

  async function handleRetry() {
    if (isLoading) {
      return;
    }

    await regenerate();
  }

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-white sm:p-6">
      <div className="mx-auto flex min-h-[calc(100dvh-2rem)] w-full max-w-3xl flex-col">
        {/* Header */}
        <header className="py-6 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            AI Assistant
          </h1>

          <p className="mt-2 text-slate-400">
            What can I help you with?
          </p>
        </header>

        {/* Chat container */}
        <section className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {messages.length === 0 ? (
              /* Empty state */
              <div className="flex min-h-87.5 items-center justify-center">
                <div className="text-center">
                  <p className="text-xl font-medium">
                    Start a conversation
                  </p>

                  <p className="mt-2 text-slate-400">
                    Ask a question or choose an example below.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                        message.role === "user"
                          ? "bg-blue-600"
                          : "bg-slate-800"
                      }`}
                    >
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide opacity-70">
                        {message.role === "user"
                          ? "You"
                          : "Assistant"}
                      </p>

                      <div className="whitespace-pre-wrap text-sm leading-6">
                        {message.parts?.map((part, index) => {
                          if (part.type === "text") {
                            return (
                              <span key={index}>
                                {part.text}
                              </span>
                            );
                          }

                          return null;
                        })}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Loading skeleton */}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl bg-slate-800 px-4 py-3">
                      <div className="space-y-2">
                        <div className="h-3 w-48 animate-pulse rounded bg-slate-700" />

                        <div className="h-3 w-32 animate-pulse rounded bg-slate-700" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Error state */}
            {error && (
              <div className="mt-4 rounded-xl border border-red-900 bg-red-950/40 p-4">
                <p className="font-medium text-red-300">
                  Something went wrong
                </p>

                <p className="mt-1 text-sm text-red-400">
                  We couldn't complete your request.
                </p>

                <button
                  type="button"
                  onClick={handleRetry}
                  disabled={isLoading}
                  className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? "Retrying..." : "Try again"}
                </button>
              </div>
            )}
          </div>

          {/* Example prompts */}
          {messages.length === 0 && (
            <div className="flex flex-wrap gap-3 px-4 pb-4 sm:px-6">
              <button
                type="button"
                onClick={() => handleExample("Explain React")}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm transition hover:bg-slate-800"
              >
                Explain React
              </button>

              <button
                type="button"
                onClick={() =>
                  handleExample("Help me debug an error")
                }
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm transition hover:bg-slate-800"
              >
                Help me debug an error
              </button>

              <button
                type="button"
                onClick={() =>
                  handleExample("Write TypeScript code")
                }
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm transition hover:bg-slate-800"
              >
                Write TypeScript code
              </button>
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex gap-3 border-t border-slate-800 p-4 sm:p-6"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              type="text"
              placeholder="Type your message..."
              className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none transition focus:border-blue-500 disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "Sending..." : "Send"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}