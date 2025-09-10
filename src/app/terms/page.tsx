
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/logo';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';

export default function TermsAndConditionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
       <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <Logo />
        <nav className="ml-auto flex items-center gap-4">
          <ThemeToggle />
          <Button variant="outline" asChild>
            <Link href="/">Back to Home</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1 py-12 md:py-16 lg:py-20">
        <div className="container max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-headline">Terms & Conditions</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none text-muted-foreground">
              <p>Last updated: {new Date().toLocaleDateString()}</p>
              
              <p>Please read these terms and conditions carefully before using Our Service.</p>

              <h2>1. Introduction</h2>
              <p>Welcome to CareHub. These Terms and Conditions govern your use of our website and services. By accessing or using the service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the service.</p>

              <h2>2. Accounts</h2>
              <p>When you create an account with us, you must provide us with information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our service.</p>

              <h2>3. Content</h2>
              <p>Our Service allows you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material. You are responsible for the Content that you post on or through the Service, including its legality, reliability, and appropriateness.</p>

              <h2>4. Intellectual Property</h2>
              <p>The Service and its original content (excluding Content provided by users), features and functionality are and will remain the exclusive property of CareHub and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.</p>

              <h2>5. Links To Other Web Sites</h2>
              <p>Our Service may contain links to third-party web sites or services that are not owned or controlled by CareHub. CareHub has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services.</p>
              
              <h2>6. Termination</h2>
              <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>

              <h2>7. Governing Law</h2>
              <p>These Terms shall be governed and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.</p>
              
              <h2>8. Changes</h2>
              <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.</p>

              <h2>9. Contact Us</h2>
              <p>If you have any questions about these Terms, please contact us at support@carehub.com.</p>
            </CardContent>
          </Card>
        </div>
      </main>
       <footer className="flex flex-col items-center justify-center gap-2 py-6 border-t sm:flex-row sm:justify-between container">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} CareHub. All rights reserved.</p>
        <div className="flex gap-4 text-xs">
            <Link href="/terms" className="text-muted-foreground hover:text-foreground">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
              Privacy Policy
            </Link>
        </div>
      </footer>
    </div>
  );
}
