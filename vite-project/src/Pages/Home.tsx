import { useEffect, useState } from "react";
import type { Joke } from "../types/joke";
import { getRandomJoke } from "../services/jokeApi";
import JokeCard from "../components/JokeCard";
import CategoryForm from "../components/CategoryForm";

const Home = () => {
  const [joke, setJoke] = useState<Joke | null>(null);

  const loadJoke = async (category: string = "Any") => {
    try {
      const data = await getRandomJoke(category);
      console.log(data); // You can remove this later
      setJoke(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchInitialJoke = async () => {
      try {
        const data = await getRandomJoke("Any");
        setJoke(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchInitialJoke();
  }, []);

  return (
    <div className="max-w-3xl mx-auto">

      <h1 className="text-4xl font-bold text-center mb-6">
        😂 Joke Generator
      </h1>

      <CategoryForm onSubmit={loadJoke} />

      <div className="flex justify-center mt-5">
        <button
          onClick={() => loadJoke("Any")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
        >
          Random Joke
        </button>
      </div>

      <JokeCard joke={joke} />

    </div>
  );
};

export default Home;