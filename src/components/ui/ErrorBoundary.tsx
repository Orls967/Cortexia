import { Component, type ErrorInfo, type ReactNode } from 'react';
import { EmptyState } from './EmptyState';

interface Props {
  title?: string;
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[CORTEXIA ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ margin: 16 }}>
          <EmptyState image="illustrations/states/state-error-boundary.svg" title={this.props.title ?? 'This part of the page stopped working'} tone="rose" role="alert">
            <p>{this.state.error.message}</p>
            <button type="button" className="cx-btn" onClick={() => this.setState({ error: null })}>Try again</button>
          </EmptyState>
        </div>
      );
    }
    return this.props.children;
  }
}
