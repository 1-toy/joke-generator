/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { Joke } from "../types/joke";

interface JokeContextType {
  favorites: Joke[];
  addFavorite: (joke: Joke) => void;
  removeFavorite: (id: number) => void;
}

const JokeContext = createContext<JokeContextType | undefined>(undefined);

export const JokeProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [favorites, setFavorites] = useState<Joke[]>(() => {
    const savedFavorites = localStorage.getItem("favorites");

    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const addFavorite = (joke: Joke) => {
    const exists = favorites.find((item) => item.id === joke.id);

    if (!exists) {
      setFavorites([...favorites, joke]);
    }
  };

  const removeFavorite = (id: number) => {
    setFavorites(favorites.filter((joke) => joke.id !== id));
  };

  return (
    <JokeContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
      }}
    >
      {children}
    </JokeContext.Provider>
  );
};

export const useJokes = () => {
  const context = useContext(JokeContext);

  if (!context) {
    throw new Error("useJokes must be used inside JokeProvider");
  }

  return context;
};