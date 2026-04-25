import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';

export const metadata = {
  title: 'Prof. Bala Ramadurai | Design Thinking & Innovation',
  description:
    'Academic portfolio of Prof. Bala Ramadurai — Design Thinking educator, innovation strategist, and mentor helping individuals and organizations think better and build bolder.',
  keywords: 'Design Thinking, Innovation, Workshops, Research, Professor, Mentor',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ChatBot />
        </ThemeProvider>
      </body>
    </html>
  );
}
