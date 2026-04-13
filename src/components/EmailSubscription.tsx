import { useState } from "react";
import { Send } from "lucide-react";

const EmailSubscription = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-16 bg-card">
      <div className="container">
        <div className="max-w-xl mx-auto text-center">
          <h3 className="text-2xl font-heading font-bold text-foreground mb-2">Stay Updated</h3>
          <p className="text-sm text-muted-foreground mb-6">Subscribe to get notified about new projects and offers</p>
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <button type="submit" className="px-6 py-3 rounded-lg gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{submitted ? "Subscribed!" : "Subscribe"}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default EmailSubscription;
