import { useMemo } from "react";
import type { UserProfile } from "../types";
import { useProfileFilters } from "./useProfileFilters";
import { useProfileSort } from "./useProfileSort";
import { filterProfiles } from "../utils/filterProfiles";
import { sortProfiles } from "../utils/sortProfiles";

export function useFilteredAndSortedProfiles(profiles: UserProfile[]) {
  // filter & sort hooks
  const { filters, toggleSkill, resetFilters, hasActiveFilters } =
    useProfileFilters();

  const { sort, setSortOption, setSortDirection } = useProfileSort();

  const filteredAndSortedResults = useMemo(() => {
    // filter & sort results
    const filteredProfiles = filterProfiles(profiles, filters);
    const sortedProfiles = sortProfiles(filteredProfiles, sort);

    return sortedProfiles;
  }, [profiles, filters, sort]);

  const resultCount = filteredAndSortedResults.length;

  const availableSkillsWithFilter = useMemo(()=>{
    const skillSet = new Set<string>
    for(const profile of filteredAndSortedResults){
      for(const skill of profile.skills){
        skillSet.add(skill);
      }
    }
    return Array.from(skillSet).sort((a,b) => a.localeCompare(b));
  }, [filteredAndSortedResults]);

  return {
    // from filter hooks
    filters,
    toggleSkill,
    resetFilters,
    hasActiveFilters,

    // from sort hooks
    sort,
    setSortOption,
    setSortDirection,
    
    // results
    resultCount,
    filteredAndSortedResults,
    availableSkillsWithFilter
  };
}
