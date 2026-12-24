import { LIVE_SITE_ENABLED } from './report-config';
import React, { useEffect, useState } from 'react';
import { view } from '@forge/bridge';
import ConfigPage from './config-page';
import ReportPage from './report-page';
import Button from '@atlaskit/button';

function App() {
  const [context, setContext] = useState(null);

  const fetchContext = () => {
    view.getContext().then(setContext);
  };

  useEffect(() => {
    if (LIVE_SITE_ENABLED) fetchContext();
  }, []);

  const renderContent = () => {
    if (!LIVE_SITE_ENABLED) {
      return <div style={{padding: '2em'}}><h1>Field Service Signoff Report</h1><p>Sanitized source showcase. Live Jira and Tempo operations are disabled until independently reviewed and configured in an authorized test site.</p></div>;
    }
    switch (context && context.moduleKey) {
      case 'field-service-signature-admin-page':
        return <ConfigPage />;
      case 'field-service-signature-issue-action':
        return <ReportPage />;
      default:
        return <div>Unknown context</div>;
    }
  };

  return (
    <div>
      {renderContent()}
    </div>
  );
}

export default App;
