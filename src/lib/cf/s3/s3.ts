
import {
    S3Client,
    GetObjectCommand,
    PutObjectCommand,
} from "@aws-sdk/client-s3";

import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";

interface UploadFile {
    filename: string;
    fileType: string;
}

interface UploadedFile {
    key: string;
}

const BUCKET = process.env.CLOUDFLARE_BUCKET!;

const ALLOWED_TYPES: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
};

const s3 = new S3Client({
    region: "auto",
    endpoint: process.env.CLOUDFLARE_S3_ENDPOINT!,
    credentials: {
        accessKeyId: process.env.ACCESS_KEY_ID!,
        secretAccessKey: process.env.SECRET_ACCESS_KEY!,
    },
});

// Generate GET URLs
export const generatePreSignedGetURLs = async (
    files: UploadedFile[]
) => {
    const generatedUrls = await Promise.all(
        files.map(async (file) => {
            const generatedUrl = await getSignedUrl(
                s3,
                new GetObjectCommand({
                    Bucket: BUCKET,
                    Key: file.key,
                }),
                { expiresIn: 3600 }
            );

            return {
                key: file.key,
                image_url: generatedUrl,
            };
        })
    );

    return generatedUrls;
};

// Generate PUT URLs
export const generatePreSignedPutURLs = async (
    files: UploadFile[],
    userId: string
) => {
    if (files.length === 0 || files.length > 10) {
        throw new Error("Upload between 1 and 10 images");
    }

    const uploads = await Promise.all(
        files.map(async (file) => {
            const extension = ALLOWED_TYPES[file.fileType];

            if (!extension) {
                throw new Error(`Unsupported file type: ${file.fileType}`);
            }

            const key = `posts/${userId}/${randomUUID()}.${extension}`;

            const uploadUrl = await getSignedUrl(
                s3,
                new PutObjectCommand({
                    Bucket: BUCKET,
                    Key: key,
                    ContentType: file.fileType,
                }),
                { expiresIn: 3600 }
            );

            return {
                key,
                uploadUrl,
                contentType: file.fileType,
            };
        })
    );

    return uploads;
};





const keys = [
    {key: "posts/Nishidh/37c59b89-683c-41b5-8c86-552bebc1dcc7.png"},
    {key: "posts/Nishidh/a6f64b11-463a-4642-bb51-342d663b9bf8.png"},
    {key: "posts/Nishidh/aa458589-2b77-4a85-a57d-39a6803f1580.png"}

];



(async () => {
    const urls = await generatePreSignedGetURLs(keys);
    console.log(urls);
})();
