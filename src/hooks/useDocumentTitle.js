import { useEffect } from 'react';

export function useDocumentTitle(title) {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = title ? `${title} | Justice Law Chambers` : 'Justice Law Chambers | Expert Legal Services';
        
        return () => {
            document.title = previousTitle;
        };
    }, [title]);
}

export default useDocumentTitle;
