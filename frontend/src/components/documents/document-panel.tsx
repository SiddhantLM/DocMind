import { FileText, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DocumentSummary } from "@/types/workspace";

interface Props {
  documents: DocumentSummary[];
  selected: string[];
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export function DocumentPanel({
  documents,
  selected,
  onSelect,
  onDelete,
}: Props) {
  return (
    <aside
      aria-label="Document details"
      className="space-y-6 border-t border-border p-6 lg:border-t-0 lg:border-l"
    >
      <section aria-labelledby="documents-heading">
        <h2 id="documents-heading" className="font-semibold">
          Documents
        </h2>
        {documents.length === 0 && (
          <div className="mt-4 rounded-xl border border-dashed border-border p-4 text-sm text-muted-foreground">
            <FileText aria-hidden="true" className="mb-2 size-5" />
            No documents uploaded.
          </div>
        )}
        <ul className="mt-3 space-y-3">
          {documents.map((doc) => (
            <li
              key={doc.id}
              className="flex items-start gap-2 rounded-lg border border-border p-3"
            >
              <label className="flex min-w-0 flex-1 gap-2">
                <input
                  type="checkbox"
                  checked={selected.includes(doc.id)}
                  onChange={() => onSelect(doc.id)}
                />
                <span className="min-w-0">
                  <span className="block break-words text-sm font-medium">
                    {doc.filename}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {doc.status} · {doc.size}
                  </span>
                </span>
              </label>
              <Button
                variant="ghost"
                aria-label={`Delete ${doc.filename}`}
                onClick={() => onDelete(doc.id)}
              >
                <Trash2 aria-hidden="true" className="size-4" />
              </Button>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="citations-heading">
        <h2 id="citations-heading" className="font-semibold">
          Citation preview
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Source excerpts will appear here when answers include citations.
        </p>
      </section>
    </aside>
  );
}
