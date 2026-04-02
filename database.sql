CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    price INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,      -- Menunjukkan kursus masih tersedia/tidak
    level TEXT DEFAULT 'Pemula',         -- Tingkat kesulitan (Pemula/Ahli)
    created_at TIMESTAMP DEFAULT NOW(),  -- Tanggal data dibuat otomatis
    is_deleted BOOLEAN DEFAULT FALSE     -- Soft delete (agar data tidak hilang permanen)
);