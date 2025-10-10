-- Remove legacy player identifiers no longer collected
ALTER TABLE `t_user`
  DROP INDEX `User_dni_key`,
  DROP COLUMN `dni`,
  DROP COLUMN `phone`;

-- Add composite identifier for name and age
CREATE UNIQUE INDEX `User_name_age_key` ON `t_user`(`name`, `age`);
