import { Loader } from './Loader';
import { ErrorMessage } from './ErrorMessage';

// One reusable component for the three states of every request:
//   "loading"   -> spinner
//   "failed"    -> error message + "Try again" button
//   "succeeded" -> the real content (children)
// "idle" (nothing requested yet) is shown as loading too.
export function AsyncContent({ status, error, onRetry, children }) {
  if (status === 'idle' || status === 'loading') {
    return <Loader />;
  }

  if (status === 'failed') {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  return children;
}
