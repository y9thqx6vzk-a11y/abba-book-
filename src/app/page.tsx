import { BookOpen, Users, Globe, FileText, User } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4 space-x-reverse">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">תנ"ך הסדרה</h1>
          </div>
          <nav className="flex items-center space-x-6 space-x-reverse text-lg">
            <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">ראשי</Link>
            <Link href="/characters" className="text-gray-600 hover:text-blue-600 transition-colors">דמויות</Link>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">סיעור מוחות</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">תכנון</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">כתיבה</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">ברוך שובך, יוצר הסיפור.</h2>
          <p className="text-xl text-gray-600">הכלים שלך לבניית עולמות וסיפורים בלתי נשכחים.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Characters Card */}
          <Link href="/characters">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2 cursor-pointer">
              <div className="flex items-center justify-center w-16 h-16 mb-6 bg-blue-100 rounded-full mx-auto">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-4">דמויות</h3>
              <p className="text-gray-600 text-center">נהל את כל הדמויות שלך, כולל ביוגרפיות, קשרים, והתפתחות לאורך הסיפור.</p>
            </div>
          </Link>

          {/* World Rules Card */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
            <div className="flex items-center justify-center w-16 h-16 mb-6 bg-green-100 rounded-full mx-auto">
              <Globe className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-center mb-4">חוקי העולם</h3>
            <p className="text-gray-600 text-center">תעד את חוקי הפיזיקה, מערכות הקסם, ההיסטוריה, והתרבויות של העולם שיצרת.</p>
          </div>

          {/* Plot Summary Card */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
            <div className="flex items-center justify-center w-16 h-16 mb-6 bg-purple-100 rounded-full mx-auto">
              <FileText className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-center mb-4">תקציר העלילה</h3>
            <p className="text-gray-600 text-center">עקוב אחר קווי העלילה המרכזיים, תפניות ואירועים חשובים בכל ספר ופרק.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
