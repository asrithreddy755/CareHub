
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/logo';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';

export default function PrivacyPolicyPage() {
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
              <CardTitle className="text-3xl font-headline">Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                <p>Last updated: {new Date().toLocaleDateString()}</p>

                <h2>1. Information We Collect</h2>
                <p>We collect information you provide directly to us. For example, we collect information when you create an account, subscribe, participate in any interactive features of our services, fill out a form, request customer support or otherwise communicate with us.</p>

                <h2>2. How We Use Information</h2>
                <p>We use the information we collect to provide, maintain, and improve our services, such as to administer your use of our services and to process your transactions. We may also use the information we collect to send you technical notices, updates, security alerts and support and administrative messages.</p>

                <h2>3. Sharing of Information</h2>
                <p>We do not share your personal information with third parties without your consent, except in the following circumstances or as described in this Privacy Policy: with vendors, consultants, and other service providers who need access to such information to carry out work on our behalf.</p>

                <h2>4. Data Security</h2>
                <p>We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.</p>

                <h2>5. Your Choices</h2>
                <p>You may update, correct or delete information about you at any time by logging into your online account. If you wish to delete or deactivate your account, please email us, but note that we may retain certain information as required by law or for legitimate business purposes.</p>

                <h2>6. Changes to this Policy</h2>
                <p>We may change this Privacy Policy from time to time. If we make changes, we will notify you by revising the date at the top of the policy and, in some cases, we may provide you with additional notice (such as adding a statement to our homepage or sending you a notification).</p>
                
                <h2>7. Contact Us</h2>
                <p>If you have any questions about this Privacy Policy, please contact us at support@carehub.com.</p>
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
