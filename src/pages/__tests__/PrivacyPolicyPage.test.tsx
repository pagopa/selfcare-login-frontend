import { render } from '@testing-library/react';
import { Mock } from 'vitest';
import { useOneTrustNotice } from '../../hooks/useOneTrustNotice';
import PrivacyPolicyPage from '../PrivacyPolicyPage';

vi.mock('../../hooks/useOneTrustNotice', () => ({
  useOneTrustNotice: vi.fn(),
}));

afterEach(() => {
  vi.clearAllMocks();
});

test('renders the OneTrust notice container using the noticeId returned by the hook', () => {
  (useOneTrustNotice as Mock).mockReturnValue({
    noticeId: 'dae939fe-cd94-4b84-8a54-cf59077b4e9e',
    isBackstage: false,
  });

  render(<PrivacyPolicyPage />);

  expect(
    document.getElementById('otnotice-dae939fe-cd94-4b84-8a54-cf59077b4e9e')
  ).toBeInTheDocument();
});

test('passes the normal and backstage configs to the hook', () => {
  (useOneTrustNotice as Mock).mockReturnValue({
    noticeId: 'dae939fe-cd94-4b84-8a54-cf59077b4e9e',
    isBackstage: false,
  });

  render(<PrivacyPolicyPage />);

  expect(useOneTrustNotice).toHaveBeenCalledWith(
    expect.anything(),
    expect.objectContaining({
      noticeId: 'dae939fe-cd94-4b84-8a54-cf59077b4e9e',
      jsonUrl:
        'https://privacyportalde-cdn.onetrust.com/storage-container/77f17844-04c3-4969-a11d-462ee77acbe1/privacy-notices/dae939fe-cd94-4b84-8a54-cf59077b4e9e/published/privacynotice.json',
    }),
    expect.objectContaining({ noticeId: '0bae3115-c67a-4f3a-ace2-ca5291a0d7aa' })
  );
});
