import { render } from '@testing-library/react';
import { Mock } from 'vitest';
import { useOneTrustNotice } from '../../hooks/useOneTrustNotice';
import TermsAndConditionsPage from '../TermsAndConditionsPage';

vi.mock('../../hooks/useOneTrustNotice', () => ({
  useOneTrustNotice: vi.fn(),
}));

afterEach(() => {
  vi.clearAllMocks();
});

test('renders the OneTrust notice container using the noticeId returned by the hook', () => {
  (useOneTrustNotice as Mock).mockReturnValue({
    noticeId: '52b77b13-7b3d-4c3d-9129-23e1a6af7e8e',
    isBackstage: false,
  });

  render(<TermsAndConditionsPage />);

  expect(
    document.getElementById('otnotice-52b77b13-7b3d-4c3d-9129-23e1a6af7e8e')
  ).toBeInTheDocument();
});

test('does not render the language dropdown when reached outside a backstage context', () => {
  (useOneTrustNotice as Mock).mockReturnValue({
    noticeId: '52b77b13-7b3d-4c3d-9129-23e1a6af7e8e',
    isBackstage: false,
  });

  render(<TermsAndConditionsPage />);

  expect(document.querySelector('.ot-privacy-notice-language-dropdown-container')).toBeNull();
});

test('renders the language dropdown when reached from a backstage context', () => {
  (useOneTrustNotice as Mock).mockReturnValue({
    noticeId: '52b77b13-7b3d-4c3d-9129-23e1a6af7e8e',
    isBackstage: true,
  });

  render(<TermsAndConditionsPage />);

  expect(
    document.querySelector('.ot-privacy-notice-language-dropdown-container')
  ).toBeInTheDocument();
});

test('passes the normal and backstage configs to the hook', () => {
  (useOneTrustNotice as Mock).mockReturnValue({
    noticeId: '52b77b13-7b3d-4c3d-9129-23e1a6af7e8e',
    isBackstage: false,
  });

  render(<TermsAndConditionsPage />);

  expect(useOneTrustNotice).toHaveBeenCalledWith(
    expect.anything(),
    expect.objectContaining({
      noticeId: '52b77b13-7b3d-4c3d-9129-23e1a6af7e8e',
      jsonUrl:
        'https://privacyportalde-cdn.onetrust.com/storage-container/77f17844-04c3-4969-a11d-462ee77acbe1/privacy-notices/52b77b13-7b3d-4c3d-9129-23e1a6af7e8e/published/privacynotice.json',
    }),
    expect.objectContaining({ noticeId: 'f2ca8812-959e-48e9-8eed-61a72d131052' })
  );
});
