import type { Joke } from "../types/joke";
import { useJokes } from "../context/JokeContext";
import { useTheme } from "../context/ThemeContext";

interface JokeCardProps {
  joke: Joke | null;
}

const JokeCard = ({ joke }: JokeCardProps) => {
  const { addFavorite } = useJokes();
  const { darkMode } = useTheme();

  if (!joke) {
    return (
      <div className="mt-8 text-center">
        <p>No joke available. Click "Random Joke" to load one.</p>
      </div>
    );
  }

  return (
    <div
      className={`mt-8 rounded-lg shadow-lg p-6 transition-all duration-300 ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-2xl font-bold mb-4">
        {joke.category} Joke
      </h2>

      {joke.type === "single" ? (
        <p className="text-lg">{joke.joke}</p>
      ) : (
        <>
          <p className="text-lg font-semibold">
            {joke.setup}
          </p>

          <p className="mt-4 text-blue-500">
            {joke.delivery}
          </p>
        </>
      )}

      <button
        onClick={() => addFavorite(joke)}
        className="mt-6 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
      >
        ❤️ Save to Favorites
      </button>
    </div>
  );
};

export default JokeCard;