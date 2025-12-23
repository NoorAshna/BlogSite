import Link from 'next/link';

interface Author {
    _id: string;
    name: string;
}

interface PostCardProps {
    _id: string;
    title: string;
    content: string;
    author: Author;
    createdAt: string;
}

export default function PostCard({ _id, title, content, author, createdAt }: PostCardProps) {
    const stripHtml = (html: string) => {
        const tmp = typeof document !== 'undefined' ? document.createElement('div') : null;
        if (tmp) {
            tmp.innerHTML = html;
            return tmp.textContent || tmp.innerText || '';
        }
        return html.replace(/<[^>]*>/g, '');
    };

    const excerpt = stripHtml(content).substring(0, 150) + (content.length > 150 ? '...' : '');
    const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <article className="bg-surface border border-slate-700 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-500">
            <div className="p-6">
                <Link href={`/posts/${_id}`}>
                    <h2 className="text-xl font-bold text-white mb-3 hover:text-indigo-400 transition-colors cursor-pointer">
                        {title}
                    </h2>
                </Link>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{excerpt}</p>
                <div className="flex justify-between items-center text-xs text-slate-500 mb-4">
                    <span className="flex items-center gap-1">
                        👤 {author?.name || 'Unknown Author'}
                    </span>
                    <span className="flex items-center gap-1">
                        📅 {formattedDate}
                    </span>
                </div>
                <Link
                    href={`/posts/${_id}`}
                    className="inline-block px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg font-medium text-sm hover:translate-x-1 hover:shadow-lg transition-all"
                >
                    Read More →
                </Link>
            </div>
        </article>
    );
}
