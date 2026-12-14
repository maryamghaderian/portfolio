import type { ReactNode } from 'react'

type Entry = {
    id: string;
    label: string;
    content: ReactNode;
}

export default function ProjectLabHub(_props: {
    lang: 'en' | 'it';
    entries: Entry[];
}) {
    return null;
}
