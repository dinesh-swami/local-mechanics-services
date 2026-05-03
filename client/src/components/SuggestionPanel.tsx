"use client";

import apiClient from "@/utilis/apiClient";
import { useDebounce } from "@/utilis/debounce";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";

type SuggestionPanelProps = {
  suggestions: Array<{
    _id: string;
    name: string;
    location: { city: string; state: string; country: string };
  }>;
};

function SuggestionPanel({
  search,
  setSearch,
}: {
  search: string;
  setSearch: (value: string) => void;
}) {
  const [suggestions, setSuggestions] = useState<SuggestionPanelProps>();
  const navigate = useNavigate();
  const debouncedSearch = useDebounce(search, 500);
  const [searchParams] = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const response = await apiClient.getSuggestion(search);
        const data = response as { data: SuggestionPanelProps };
        setSuggestions(data.data);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
      }
    };

    if (!search) return;

    if (debouncedSearch) {
      void fetchSuggestions();
    }
  }, [debouncedSearch, search]);

  return (
    <>
      {search && suggestions && (
        <div className="absolute z-50 mt-3 w-full rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-300/30">
          <ul className="flex flex-col gap-2 text-sm text-slate-600">
            {suggestions.suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="cursor-pointer rounded-2xl p-3 transition hover:bg-slate-50"
                onClick={() => {
                  setSearch(suggestion.name);
                  params.set("query", suggestion.name);
                  navigate(`/search/?${params.toString()}`);
                }}
              >
                <span className="font-semibold text-slate-800">{suggestion.name}</span>{" "}
                <span className="text-slate-500">
                  {suggestion.location.city}, {suggestion.location.state}, {suggestion.location.country}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default SuggestionPanel;
