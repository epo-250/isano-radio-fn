import { TeamMember } from "../utils/api";

// Sort team members by displayOrder (lower numbers first), then by category and name
export const sortTeamMembersByDisplayOrder = (members: TeamMember[]): TeamMember[] => {
  return members.sort((a, b) => {
    // First sort by displayOrder (null/undefined values go last)
    const aOrder = a.displayOrder ?? Number.MAX_SAFE_INTEGER;
    const bOrder = b.displayOrder ?? Number.MAX_SAFE_INTEGER;
    
    if (aOrder !== bOrder) {
      return aOrder - bOrder;
    }
    
    // If displayOrder is the same or both null, sort by category
    const categoryOrder = ['presenter', 'management', 'technical'];
    const aCategoryIndex = categoryOrder.indexOf(a.category);
    const bCategoryIndex = categoryOrder.indexOf(b.category);
    
    if (aCategoryIndex !== bCategoryIndex) {
      return aCategoryIndex - bCategoryIndex;
    }
    
    // Finally sort by full name
    return a.fullName.localeCompare(b.fullName);
  });
};

// Sort team members by category first, then by displayOrder
export const sortTeamMembersByCategoryAndDisplayOrder = (members: TeamMember[]): TeamMember[] => {
  return members.sort((a, b) => {
    // First sort by category
    const categoryOrder = ['presenter', 'management', 'technical'];
    const aCategoryIndex = categoryOrder.indexOf(a.category);
    const bCategoryIndex = categoryOrder.indexOf(b.category);
    
    if (aCategoryIndex !== bCategoryIndex) {
      return aCategoryIndex - bCategoryIndex;
    }
    
    // Within same category, sort by displayOrder
    const aOrder = a.displayOrder ?? Number.MAX_SAFE_INTEGER;
    const bOrder = b.displayOrder ?? Number.MAX_SAFE_INTEGER;
    
    if (aOrder !== bOrder) {
      return aOrder - bOrder;
    }
    
    // Finally sort by full name
    return a.fullName.localeCompare(b.fullName);
  });
};
