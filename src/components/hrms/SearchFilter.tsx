import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ChevronDown } from 'lucide-react';
import type { FilterOption } from '../../types/hrms';

interface FilterGroup {
  key: string;
  label: string;
  options: FilterOption[];
}

interface SearchFilterProps {
  placeholder?: string;
  filterGroups?: FilterGroup[];
  onSearch: (query: string) => void;
  onFilterChange: (filters: Record<string, string[]>) => void;
}

export function SearchFilter({
  placeholder = 'Search...',
  filterGroups = [],
  onSearch,
  onFilterChange,
}: SearchFilterProps) {
  const [query, setQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});

  const handleSearch = (value: string) => {
    setQuery(value);
    onSearch(value);
  };

  const toggleFilter = (groupKey: string, value: string) => {
    setActiveFilters((prev) => {
      const current = prev[groupKey] || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      
      const newFilters = { ...prev, [groupKey]: updated };
      onFilterChange(newFilters);
      return newFilters;
    });
  };

  const clearFilters = () => {
    setActiveFilters({});
    onFilterChange({});
  };

  const hasActiveFilters = Object.values(activeFilters).some((v) => v.length > 0);

  return (
    <div className="space-y-3">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder={placeholder}
            className="
              w-full pl-12 pr-4 py-3 rounded-2xl
              bg-white/5 border border-white/10
              text-white placeholder-gray-500
              focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50
              transition-all duration-200
            "
          />
          {query && (
            <button
              onClick={() => handleSearch('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        
        {filterGroups.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`
              px-4 py-3 rounded-2xl font-medium flex items-center gap-2
              transition-all duration-200
              ${hasActiveFilters
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10'
              }
            `}
          >
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
            {hasActiveFilters && (
              <span className="bg-cyan-500 text-white text-xs px-2 py-0.5 rounded-full">
                {Object.values(activeFilters).flat().length}
              </span>
            )}
            <ChevronDown className={`w-4 h-4 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
          </motion.button>
        )}
      </div>

      {/* Filter Panel */}
      <AnimatePresence>
        {isFilterOpen && filterGroups.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-white">Filters</span>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-cyan-400 hover:text-cyan-300"
                  >
                    Clear all
                  </button>
                )}
              </div>
              
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filterGroups.map((group) => (
                  <div key={group.key}>
                    <span className="text-xs text-gray-400 uppercase tracking-wider">
                      {group.label}
                    </span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {group.options.map((option) => {
                        const isActive = activeFilters[group.key]?.includes(option.value);
                        return (
                          <motion.button
                            key={option.value}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => toggleFilter(group.key, option.value)}
                            className={`
                              px-3 py-1.5 rounded-full text-sm font-medium
                              transition-all duration-200
                              ${isActive
                                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                                : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-gray-300'
                              }
                            `}
                          >
                            {option.label}
                            {option.count !== undefined && (
                              <span className="ml-1.5 text-xs opacity-60">
                                ({option.count})
                              </span>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-wrap gap-2"
        >
          {Object.entries(activeFilters).map(([groupKey, values]) =>
            values.map((value) => {
              const group = filterGroups.find((g) => g.key === groupKey);
              const option = group?.options.find((o) => o.value === value);
              return (
                <motion.span
                  key={`${groupKey}-${value}`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-sm border border-cyan-500/30"
                >
                  <span className="text-gray-400">{group?.label}:</span>
                  {option?.label}
                  <button
                    onClick={() => toggleFilter(groupKey, value)}
                    className="ml-1 hover:text-white"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </motion.span>
              );
            })
          )}
        </motion.div>
      )}
    </div>
  );
}
