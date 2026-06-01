import { $WorldSection } from "@package/me/cortex/voxy/common/world";
import { $IStoredSectionPositionIterator, $IMappingStorage } from "@package/me/cortex/voxy/common/config";

declare module "@package/me/cortex/voxy/common/config/section" {
    export class $SectionStorage implements $IMappingStorage, $IStoredSectionPositionIterator {
        loadSection(arg0: $WorldSection): number;
        saveSection(arg0: $WorldSection): void;
        constructor();
    }
}
