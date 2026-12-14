import { Button } from './Button';

// Shown when a request fails. "onRetry" is optional.
export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message" role="alert">
      <p>
        <strong>Something went wrong.</strong> {message}
      </p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
