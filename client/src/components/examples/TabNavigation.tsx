import { useState } from 'react';
import TabNavigation from '../TabNavigation';

export default function TabNavigationExample() {
  const [activeTab, setActiveTab] = useState('accounts');

  //todo: remove mock functionality
  const tabs = [
    { id: 'accounts', label: 'Ad Accounts', count: 3 },
    { id: 'campaigns', label: 'Campaigns', count: 0 },
    { id: 'adsets', label: 'Ad Sets', count: 0 },
    { id: 'ads', label: 'Ads', count: 0 },
    { id: 'creatives', label: 'Ad Creatives', count: 0 },
  ];

  return (
    <TabNavigation
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    />
  );
}
