import { $Supplier_, $IntConsumer_, $BooleanSupplier_, $IntSupplier_ } from "@package/java/util/function";
import { $Pair } from "@package/me/cortex/voxy/common/util";
import { $Runnable } from "@package/java/lang";

declare module "@package/me/cortex/voxy/common/thread" {
    export class $MultiThreadPrioritySemaphore {
        createBlock(): $MultiThreadPrioritySemaphore$Block;
        pooledRelease(permits: number): void;
        constructor(executor: $IntSupplier_);
    }
    export class $ServiceManager {
        shutdown(): void;
        tryRunAJob(): number;
        createServiceNoCleanup(ctxFactory: $Supplier_<$Runnable>, weight: number, name: string): $Service;
        createServiceNoCleanup(ctxFactory: $Supplier_<$Runnable>, weight: number): $Service;
        createService(ctxFactory: $Supplier_<$Pair<$Runnable, $Runnable>>, weight: number): $Service;
        createService(ctxFactory: $Supplier_<$Pair<$Runnable, $Runnable>>, weight: number, name: string): $Service;
        createService(ctxFactory: $Supplier_<$Pair<$Runnable, $Runnable>>, weight: number, name: string, limiter: $BooleanSupplier_): $Service;
        constructor(jobRelease: $IntConsumer_);
    }
    export class $Service {
        shutdown(): number;
        execute(): void;
        isLive(): boolean;
        drain(): number;
        numJobs(): number;
        steal(): boolean;
        blockTillEmpty(): void;
        get live(): boolean;
    }
    export class $UnifiedServiceThreadPool {
        static main(args: string[]): void;
        shutdown(): void;
        setNumThreads(threads: number): boolean;
        groupSemaphore: $MultiThreadPrioritySemaphore;
        serviceManager: $ServiceManager;
        constructor();
        set numThreads(value: number);
    }
}
