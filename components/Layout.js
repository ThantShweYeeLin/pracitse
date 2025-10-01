import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Layout({ children, title = 'Exam Practice App' }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>{title}</title>
        <meta name="description" content="Next.js Exam Practice App" />
        <base href={process.env.NODE_ENV === 'production' ? '/practise/' : '/'} />
      </Head>

      <nav className="bg-blue-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-xl font-bold">
            Exam Practice App
          </Link>
          <Link 
            href="/create" 
            className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            Add New Item
          </Link>
        </div>
      </nav>

      <main className="container mx-auto p-4">
        {children}
      </main>
    </div>
  );
}