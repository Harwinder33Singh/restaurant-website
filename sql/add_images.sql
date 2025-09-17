-- Add Image column to existing Products table
ALTER TABLE Products ADD COLUMN Image VARCHAR(500);

-- Update existing products with image URLs
UPDATE Products SET Image = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop' WHERE ID = 'TECH001';
UPDATE Products SET Image = 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=300&h=300&fit=crop' WHERE ID = 'TECH002';
UPDATE Products SET Image = 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop' WHERE ID = 'TECH003';
UPDATE Products SET Image = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop' WHERE ID = 'TECH004';
UPDATE Products SET Image = 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=300&fit=crop' WHERE ID = 'TECH005';
UPDATE Products SET Image = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop' WHERE ID = 'TECH006';
UPDATE Products SET Image = 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=300&h=300&fit=crop' WHERE ID = 'TECH007';
UPDATE Products SET Image = 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop' WHERE ID = 'TECH008';
UPDATE Products SET Image = 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=300&h=300&fit=crop' WHERE ID = 'TECH009';
UPDATE Products SET Image = 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop' WHERE ID = 'TECH010';

-- Verify the updates
SELECT ID, Name, Image FROM Products;