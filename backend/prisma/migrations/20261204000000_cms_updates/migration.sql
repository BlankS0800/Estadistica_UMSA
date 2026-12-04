-- AlterTable convenio: add editable link and image
ALTER TABLE "convenio" ADD COLUMN IF NOT EXISTS "link" VARCHAR(500) NOT NULL DEFAULT 'https://drive.google.com/';
ALTER TABLE "convenio" ADD COLUMN IF NOT EXISTS "imagen" VARCHAR(500);

-- AlterTable revista: add editable cover image
ALTER TABLE "revista" ADD COLUMN IF NOT EXISTS "imagen" VARCHAR(500);

-- CreateTable miembro_sociedad_cientifica
CREATE TABLE IF NOT EXISTS "miembro_sociedad_cientifica" (
    "id" SERIAL NOT NULL,
    "nombre" VARCHAR(255) NOT NULL,
    "cargo" VARCHAR(255) NOT NULL,

    CONSTRAINT "miembro_sociedad_cientifica_pkey" PRIMARY KEY ("id")
);

-- Migrate legacy Estamendo/Estamento Docente authority role to HCC
UPDATE "docente"
SET "cargo_autoridad" = 'HCC'
WHERE LOWER(TRIM("cargo_autoridad")) IN ('estamendo docente', 'estamento docente');
