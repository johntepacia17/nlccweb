import { Component } from 'react';

// Class component: React has no hook equivalent for error boundaries.
export class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? (
      <div className="container" role="alert">
        <h1>Something Went Wrong</h1>
        <p>Please reload the page.</p>
      </div>
    ) : (
      this.props.children
    );
  }
}
