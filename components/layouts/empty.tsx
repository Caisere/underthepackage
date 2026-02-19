import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { IconFolderCode } from "@tabler/icons-react";

export function EmptyDemo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconFolderCode />
        </EmptyMedia>
        <EmptyTitle>Package Not Found</EmptyTitle>
        <EmptyDescription className="text-text-muted">
          No packages found for the searched name yet
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row justify-center gap-2 text-text-muted">
        <span>
          Click on the Request Package at the top right to Request for this
          Package
        </span>
      </EmptyContent>
    </Empty>
  );
}
