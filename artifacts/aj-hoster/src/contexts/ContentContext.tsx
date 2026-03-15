import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { db, ref, onValue, set } from "@/lib/firebase";
import { SiteContent, defaultContent } from "@/lib/defaultContent";

interface ContentContextType {
  content: SiteContent;
  updateContent: (path: string, value: unknown) => Promise<void>;
  saveSection: (section: keyof SiteContent, value: unknown) => Promise<void>;
  loading: boolean;
}

const ContentContext = createContext<ContentContextType>({
  content: defaultContent,
  updateContent: async () => {},
  saveSection: async () => {},
  loading: true,
});

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const contentRef = ref(db, "siteContent");
    const unsubscribe = onValue(contentRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        setContent((prev) => deepMerge(prev, data));
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const updateContent = async (path: string, value: unknown) => {
    await set(ref(db, `siteContent/${path}`), value);
  };

  const saveSection = async (section: keyof SiteContent, value: unknown) => {
    await set(ref(db, `siteContent/${section}`), value);
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, saveSection, loading }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}

function deepMerge<T>(target: T, source: Partial<T>): T {
  const output = { ...target };
  for (const key in source) {
    if (
      source[key] !== null &&
      typeof source[key] === "object" &&
      !Array.isArray(source[key]) &&
      typeof target[key] === "object" &&
      !Array.isArray(target[key])
    ) {
      (output as Record<string, unknown>)[key] = deepMerge(
        (target as Record<string, unknown>)[key],
        source[key] as Record<string, unknown>
      );
    } else if (source[key] !== undefined) {
      (output as Record<string, unknown>)[key] = source[key];
    }
  }
  return output;
}
