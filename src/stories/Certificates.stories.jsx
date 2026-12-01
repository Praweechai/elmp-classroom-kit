import { useState } from 'react';
import PropTypes from 'prop-types';

import { Page3 } from './page3';
import { CertificateDialog, CertificatesView2 } from '../index';
import { certificates, dashboard } from '../__fixtures__/portal';

// Plan 5 S-104 Certificates: earned cards (View dialog, Download, Verify), revoked, locked (course not finished).
// stories have no Portal: an empty PDF stands in
const loadPdf = () => Promise.resolve(new Blob(['%PDF-1.4'], { type: 'application/pdf' }));
const page = (locale, props) => (
  <Page3 current="certificates" locale={locale}>
    <CertificatesView2
      items={certificates.data}
      courses={dashboard.data.courses}
      loadPdf={loadPdf}
      verifyUrl="#verify"
      onDownload={() => {}}
      {...props}
    />
  </Page3>
);

export default { title: 'Plan 5/Certificates', parameters: { layout: 'fullscreen' } };

export const Cards = { render: (_, { globals }) => page(globals.locale, {}) };
export const Empty = { render: (_, { globals }) => page(globals.locale, { items: [], courses: [] }) };

const DialogDemo = ({ locale }) => {
  const [open, setOpen] = useState(true);
  // The dialog floats over the page (the screenshot tool needs the page under it).
  return (
    <>
      {page(locale, {})}
      {open && (
        <CertificateDialog
          certificate={certificates.data[0]}
          loadPdf={loadPdf}
          onClose={() => setOpen(false)}
          onDownload={() => {}}
        />
      )}
    </>
  );
};
DialogDemo.propTypes = { locale: PropTypes.string };
export const ViewDialog = { render: (_, { globals }) => <DialogDemo locale={globals.locale} /> };
