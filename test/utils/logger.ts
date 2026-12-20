
import fs from 'node:fs';
import path from 'node:path';

type LogLevel = 'INFO' | 'PASS' | 'WARN' | 'ERROR';

class Logger {

    private static readonly logDirectory = path.resolve(process.cwd(), 'logs');

    private static readonly logFile = path.join(
        Logger.logDirectory,
        'automation.log'
    );

    private static writeLog(level: LogLevel, message: string): void {

        const timestamp = new Date().toISOString();

        const logMessage = `[${timestamp}] [${level}] ${message}`;

        // Display log in IntelliJ terminal
        console.log(logMessage);

        // Create logs directory if it doesn't exist
        if (!fs.existsSync(Logger.logDirectory)) {
            fs.mkdirSync(Logger.logDirectory, { recursive: true });
        }

        // Append log to file
        fs.appendFileSync(Logger.logFile, logMessage + '\n', 'utf8');
    }

    public static info(message: string): void {
        Logger.writeLog('INFO', message);
    }

    public static pass(message: string): void {
        Logger.writeLog('PASS', message);
    }

    public static warn(message: string): void {
        Logger.writeLog('WARN', message);
    }

    public static error(message: string, error?: unknown): void {

        const errorMessage = error instanceof Error
            ? error.stack || error.message
            : error !== undefined
                ? String(error)
                : '';

        Logger.writeLog(
            'ERROR',
            errorMessage ? `${message}\n${errorMessage}` : message
        );
    }
}

export default Logger;
