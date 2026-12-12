import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application error:', error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="starfield-canvas flex min-h-screen items-center justify-center px-6 text-[#F6F7FC]">
          <div className="max-w-md rounded-3xl border border-[#F6F7FC]/12 bg-[#101428] p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-[#F6F7FC]">
              Something drifted off course.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#C8D0E4]">
              Please refresh the page to bring Octi back into orbit.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-full bg-[#84F28B] px-6 py-2.5 text-sm font-semibold text-[#070914] transition-opacity hover:opacity-90"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
