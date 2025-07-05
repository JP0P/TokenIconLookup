import { useState, useEffect, useRef } from "react";
import { Search, Loader2 } from "lucide-react";
import { Input } from "./input";
import { Button } from "./button";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { type SearchSuggestion } from "@shared/schema";

interface CommandSearchProps {
  value: string;
  onValueChange: (value: string) => void;
  onSelect: (suggestion: SearchSuggestion) => void;
  placeholder?: string;
  className?: string;
}

export function CommandSearch({ 
  value, 
  onValueChange, 
  onSelect, 
  placeholder = "Search tokens...",
  className 
}: CommandSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const containerRef = useRef<HTMLDivElement>(null);

  const { data: suggestions, isLoading } = useQuery({
    queryKey: ['/api/search', inputValue],
    queryFn: async () => {
      if (!inputValue || inputValue.trim().length < 2) {
        return { coins: [] };
      }
      
      const response = await fetch(`/api/search?q=${encodeURIComponent(inputValue.trim())}`);
      if (!response.ok) {
        throw new Error('Failed to fetch suggestions');
      }
      return response.json();
    },
    enabled: inputValue.trim().length >= 2,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (newValue: string) => {
    setInputValue(newValue);
    onValueChange(newValue);
    setIsOpen(newValue.trim().length >= 2);
  };

  const handleSelect = (suggestion: SearchSuggestion) => {
    onSelect(suggestion);
    setIsOpen(false);
  };

  const showSuggestions = isOpen && inputValue.trim().length >= 2 && suggestions?.coins?.length > 0;

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => setIsOpen(inputValue.trim().length >= 2)}
          placeholder={placeholder}
          className="pl-10"
        />
        {isLoading && (
          <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
        )}
      </div>

      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 max-h-60 overflow-auto rounded-md border bg-popover p-1 shadow-lg">
          {suggestions.coins.map((suggestion: SearchSuggestion) => (
            <Button
              key={suggestion.id}
              variant="ghost"
              className="w-full justify-start h-auto p-2 text-left"
              onClick={() => handleSelect(suggestion)}
            >
              <div className="flex items-center space-x-3">
                <img
                  src={suggestion.thumb}
                  alt={suggestion.name}
                  className="w-6 h-6 rounded-full"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-sm">{suggestion.name}</span>
                    <span className="text-xs text-muted-foreground uppercase">
                      {suggestion.symbol}
                    </span>
                  </div>
                  {suggestion.market_cap_rank && (
                    <div className="text-xs text-muted-foreground">
                      Rank #{suggestion.market_cap_rank}
                    </div>
                  )}
                </div>
              </div>
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}