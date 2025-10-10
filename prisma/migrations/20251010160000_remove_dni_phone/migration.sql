-- Remove legacy player identifiers no longer collected
ALTER TABLE `User`
  DROP INDEX `User_dni_key`,
  DROP COLUMN `dni`,
  DROP COLUMN `phone`;

-- Add composite identifier for name and age
CREATE UNIQUE INDEX `User_name_age_key` ON `User`(`name`, `age`);
