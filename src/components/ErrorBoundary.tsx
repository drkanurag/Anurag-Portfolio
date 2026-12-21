import React from 'react';
import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
  resetKey?: string | number;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, errorMessage: '' });
    }
  }

  private handleRetry = () => {
    this.setState({ hasError: false, errorMessage: '' });
    this.props.onReset?.();
  };

  private handleReload = () => {
    window.location.reload();
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isChunkError = /chunk|loading|dynamically imported module|failed to fetch/i.test(
      this.state.errorMessage
    );

    return (
      <div
        role="alert"
        className="card-surface rounded-2xl p-6 sm:p-8 text-center max-w-xl mx-auto my-8 space-y-4"
      >
        <div className="w-11 h-11 rounded-full bg-accent-warning/10 border border-accent-warning/35 flex items-center justify-center mx-auto text-accent-warning">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-text-primary">
            {this.props.fallbackTitle || 'Unable to load this section'}
          </h2>
          <p className="text-xs text-text-muted mt-1.5 leading-relaxed">
            {isChunkError
              ? 'Reload page to load the latest application version.'
              : this.state.errorMessage}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {!isChunkError && (
            <button
              type="button"
              onClick={this.handleRetry}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary-container text-on-accent text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          )}
          <button
            type="button"
            onClick={this.handleReload}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border-glass bg-surface-elevated text-text-primary text-xs font-medium hover:border-primary-container transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reload page</span>
          </button>
        </div>
      </div>
    );
  }
}
