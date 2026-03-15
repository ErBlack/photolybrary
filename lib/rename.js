import { rename, readFile } from 'fs/promises';
import exif from './exif.js';
import nameTreats from './nameTreats.js';
import { dirname, extname, basename } from 'path';

const CORRECT_NAME_REGEXP = /^\d{4}\.\d{2}.\d{2} \d{2}.\d{2}.\d{2}$/;

const d2 = (n) => `0${n}`.slice(-2);

function getFileName(exifData) {
    const d = exifData?.DateTimeOriginal;
    if (!(d instanceof Date)) throw new Error('Unable to get EXIF date');
    return `${d.getFullYear()}.${d2(d.getMonth() + 1)}.${d2(d.getDate())} ${d2(d.getHours())}.${d2(d.getMinutes())}.${d2(d.getSeconds())}`;
}

export default async function exec(paths, dryRun) {
    const result = await Promise.all(
        paths.map(async (oldPath) => {
            const dir = dirname(oldPath);
            const ext = extname(oldPath);
            const name = basename(oldPath, ext);

            if (CORRECT_NAME_REGEXP.test(name)) {
                process.stdout.write(`SKIP: ${basename(oldPath)}\n`);
                return true;
            }

            let newName = false;
            let error;

            try {
                const exifData = await exif(oldPath);

                newName = getFileName(exifData);
            } catch (e) {
                newName = nameTreats(name);

                error = e.message;
            }

            if (!newName) {
                process.stderr.write(`FAILED: ${basename(oldPath)} ${error}\n`);
                return false;
            }

            const newPath = `${dir}/${newName}${ext.toLocaleLowerCase()}`;

            if (!dryRun) await rename(oldPath, newPath);

            process.stdout.write(`SUCCESS: ${basename(oldPath)} → ${basename(newPath)}\n`);
            return true;
        }),
    );

    const success = result.filter(Boolean).length;
    const failed = result.length - success;

    process.stdout.write(`success: ${success}, failed: ${failed}\n`);
};
