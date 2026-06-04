export type ServerResponse = {
    success: true;
    progress: number;
} | {
    success: false;
    error: string;
}



// closure with progress
export function createEndpoint(latencyMs = 500){
    let progress = 5;

    return function query(): Promise<ServerResponse>{
        return new Promise<ServerResponse>(resolve => {
            setTimeout(() => {
                progress = Math.min(100, progress + 20);
                resolve({success: true, progress});
            }, latencyMs);
        });
    }
}
