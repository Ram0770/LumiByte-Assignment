import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { useState } from 'react';

function AnswerFeedback() {
  const [feedback, setFeedback] = useState(null);

  const handleFeedback = (type) => {
    setFeedback(type);
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      <button
        onClick={() => handleFeedback('like')}
        className={`p-1.5 rounded transition-colors ${
          feedback === 'like'
            ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
            : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400'
        }`}
        aria-label="Like response"
      >
        <ThumbsUp className="w-4 h-4" />
      </button>
      <button
        onClick={() => handleFeedback('dislike')}
        className={`p-1.5 rounded transition-colors ${
          feedback === 'dislike'
            ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
            : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400'
        }`}
        aria-label="Dislike response"
      >
        <ThumbsDown className="w-4 h-4" />
      </button>
    </div>
  );
}

export default AnswerFeedback;
