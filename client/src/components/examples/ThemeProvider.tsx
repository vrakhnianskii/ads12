import { ThemeProvider } from '../ThemeProvider';

export default function ThemeProviderExample() {
  return (
    <ThemeProvider defaultTheme="dark">
      <div className="p-8">
        <p className="text-h1 text-foreground">Theme provider is active</p>
        <p className="text-body text-muted-foreground">Dark mode is enabled by default</p>
      </div>
    </ThemeProvider>
  );
}
