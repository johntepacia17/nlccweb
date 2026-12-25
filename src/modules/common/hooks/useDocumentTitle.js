import { useEffect } from 'react';
import { CHURCH } from '@modules/common/constants/church';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${CHURCH.name}` : CHURCH.name;
  }, [title]);
}
