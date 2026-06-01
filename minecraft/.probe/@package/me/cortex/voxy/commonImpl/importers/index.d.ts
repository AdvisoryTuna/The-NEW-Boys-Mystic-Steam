import { $WorldEngine } from "@package/me/cortex/voxy/common/world";

declare module "@package/me/cortex/voxy/commonImpl/importers" {
    export class $IDataImporter {
    }
    export interface $IDataImporter {
        shutdown(): void;
        isRunning(): boolean;
        getEngine(): $WorldEngine;
        runImport(arg0: $IDataImporter$IUpdateCallback, arg1: $IDataImporter$ICompletionCallback): void;
        get running(): boolean;
        get engine(): $WorldEngine;
    }
}
