import React from 'react';
import DevotionalExperienceSection from './DevotionalExperienceSection';

/**
 * BhajanOfTheDay (Component Adapter)
 * Upgraded to the complete CMS-driven "Experience Jain Devotion" section.
 * Re-exports DevotionalExperienceSection for backward compatibility.
 */
export default function BhajanOfTheDay(props) {
  return <DevotionalExperienceSection {...props} />;
}

export { DevotionalExperienceSection };
