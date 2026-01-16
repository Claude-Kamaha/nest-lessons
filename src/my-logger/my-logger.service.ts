import { ConsoleLogger, Injectable } from '@nestjs/common';

@Injectable()
export class MyLoggerService extends ConsoleLogger {
    log(message: string) {
        super.log(`[MyLogger] ${message}`);
    }

    error(message: string, trace: string) {
        super.error(`[MyLogger] ${message}`, trace);
    }

    warn(message: string) {
        super.warn(`[MyLogger] ${message}`);
    }

    debug(message: string) {
        super.debug(`[MyLogger] ${message}`);
    }

    verbose(message: string) {
        super.verbose(`[MyLogger] ${message}`);
    }   
}
