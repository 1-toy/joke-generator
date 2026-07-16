import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type { Joke } from "../types/joke";
import { useJokes } from "../context/JokeContext";

const Favorites = () => {
  const { favorites, removeFavorite } = useJokes();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return favorites.filter((joke) => {
      const text =
        joke.type === "single"
          ? joke.joke ?? ""
          : `${joke.setup} ${joke.delivery}`;

      return text.toLowerCase().includes(search.toLowerCase());
    });
  }, [favorites, search]);

  const columns = useMemo<ColumnDef<Joke>[]>(
    () => [
      {
        header: "Category",
        accessorKey: "category",
      },
      {
        header: "Joke",
        cell: ({ row }) => {
          const joke = row.original;

          return joke.type === "single"
            ? joke.joke
            : `${joke.setup} ${joke.delivery}`;
        },
      },
      {
        header: "Action",
        cell: ({ row }) => (
          <button
            onClick={() => removeFavorite(row.original.id)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Remove
          </button>
        ),
      },
    ],
    [removeFavorite]
  );

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: filtered,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-6">
        Favorite Jokes
      </h1>

      <input
        type="text"
        placeholder="Search jokes..."
        className="border p-2 rounded w-full mb-5"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="w-full border border-gray-300">
        <thead className="bg-gray-200">
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id}>
              {group.headers.map((header) => (
                <th key={header.id} className="border p-2">
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="border p-2">
                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {filtered.length === 0 && (
        <p className="text-center mt-5">
          No favorite jokes found.
        </p>
      )}
    </div>
  );
};

export default Favorites;