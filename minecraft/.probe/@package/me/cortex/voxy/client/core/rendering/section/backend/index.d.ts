import { $Viewport } from "@package/me/cortex/voxy/client/core/rendering";
import { $IGeometryData } from "@package/me/cortex/voxy/client/core/rendering/section/geometry";
import { $List_ } from "@package/java/util";

declare module "@package/me/cortex/voxy/client/core/rendering/section/backend" {
    export class $AbstractSectionRenderer<T extends $Viewport<T>, J extends $IGeometryData> {
        free(): void;
        addDebug(lines: $List_<string>): void;
        renderOpaque(arg0: T): void;
        createViewport(): T;
        renderTranslucent(arg0: T): void;
        renderTemporal(arg0: T): void;
        getGeometryManager(): J;
        buildDrawCalls(arg0: T): void;
        postOpaquePreperation(viewport: T): void;
        get geometryManager(): J;
    }
}
