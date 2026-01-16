export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto py-6 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} SparkSafe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
