import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('AlterEgo crashed:', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="ae-error-fallback">
          <p className="ae-error-fallback-title">Something crashed.</p>
          <p className="ae-error-fallback-detail">{this.state.error.message}</p>
          <button
            type="button"
            className="ae-cta"
            onClick={() => this.setState({ error: null })}
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
