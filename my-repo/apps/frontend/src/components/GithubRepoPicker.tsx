
import { useState } from "react";
import axios from "axios";
import {
  Github,
  Search,
  X,
  GitBranch,
  Check,
  Loader2,
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

export type GithubRepository = {
  id: number;
  name: string;
  fullName: string;
  private: boolean;
  url: string;
  description: string | null;
  defaultBranch: string;
};

type Props = {
  onAttach: (repositories: GithubRepository[]) => void;
};

export default function GithubRepoPicker({ onAttach }: Props) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [repositories, setRepositories] = useState<GithubRepository[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const loadRepositories = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/github/repositories`,
        { withCredentials: true }
      );

      setRepositories(response.data.repositories || []);
      setOpen(true);
    } catch (error) {
      if (
        axios.isAxiosError(error) &&
        error.response?.status === 409
      ) {
        try {
          const response = await axios.post(
            `${API_URL}/github/connect`,
            {},
            { withCredentials: true }
          );

          window.location.href = response.data.installUrl;
          return;
        } catch (connectError) {
          console.error(connectError);
          setError("Could not start GitHub installation.");
        }
      } else {
        console.error(error);
        setError("Could not load your repositories.");
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleRepository = (id: number) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const attachRepositories = () => {
    const selected = repositories.filter((repo) =>
      selectedIds.includes(repo.id)
    );

    onAttach(selected);
    setOpen(false);
  };

  const filteredRepositories = repositories.filter((repo) =>
    repo.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <button
        type="button"
        className="tool-button"
        onClick={loadRepositories}
        disabled={loading}
      >
        {loading ? (
          <Loader2 size={15} className="animate-spin" />
        ) : (
          <Github size={15} />
        )}
        {loading ? "Loading..." : "Add repository"}
      </button>

      {error && (
        <p className="mt-2 text-xs text-red-400">{error}</p>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <div className="w-full max-w-lg rounded-xl border border-gray-700 bg-[#151515] p-5 text-white shadow-2xl">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  Attach repositories
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Select one or more repositories for this task.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>

            {/* Search */}
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-gray-700 px-3">
              <Search size={16} className="text-gray-400" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search repositories..."
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-gray-500"
              />
            </div>

            {/* Repository list */}
            <div className="max-h-80 space-y-2 overflow-y-auto">
              {filteredRepositories.length === 0 ? (
                <p className="py-8 text-center text-sm text-gray-400">
                  No repositories found.
                </p>
              ) : (
                filteredRepositories.map((repo) => {
                  const selected = selectedIds.includes(repo.id);

                  return (
                    <button
                      type="button"
                      key={repo.id}
                      onClick={() => toggleRepository(repo.id)}
                      className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition ${
                        selected
                          ? "border-blue-500 bg-blue-500/10"
                          : "border-gray-700 hover:bg-gray-800"
                      }`}
                    >
                      {/* Checkbox */}
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                          selected
                            ? "border-blue-500 bg-blue-500"
                            : "border-gray-600"
                        }`}
                      >
                        {selected && <Check size={13} />}
                      </span>

                      <Github size={17} className="shrink-0" />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {repo.fullName}
                        </p>

                        <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                          <span>
                            {repo.private ? "Private" : "Public"}
                          </span>
                          <span>·</span>
                          <GitBranch size={12} />
                          <span>{repo.defaultBranch}</span>
                        </div>

                        {repo.description && (
                          <p className="mt-1 truncate text-xs text-gray-500">
                            {repo.description}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-gray-800 pt-4">
              <span className="text-xs text-gray-400">
                {selectedIds.length} selected
              </span>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm text-gray-300 hover:bg-gray-800"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={selectedIds.length === 0}
                  onClick={attachRepositories}
                  className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Attach selected
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
