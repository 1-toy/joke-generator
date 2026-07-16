import axios from "axios";
import type { Joke } from "../types/joke";

export const getRandomJoke = async (
  category: string = "Any"
): Promise<Joke> => {
  const response = await axios.get<Joke>(
    `https://v2.jokeapi.dev/joke/${category}`
  );

  return response.data;
};