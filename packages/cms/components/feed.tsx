import { ReactNode } from "react";

type FeedProps = {
  queries: any[];
  children?: (data: any[]) => ReactNode | Promise<ReactNode>;
};

export function Feed({ queries, children }: FeedProps) {
  // Example: fetch or run queries (replace with your actual logic)
  const fakeData = [
  {
    legalPages: {
      items: [
        { _title: "Privacy Policy", _slug: "privacy-policy" },
        { _title: "Terms of Service", _slug: "terms-of-service" }
      ]
    }
  }
];

  return (
    <>
      {children ? children(fakeData) : null}
    </>
  );
}
