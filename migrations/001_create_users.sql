IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'users' AND type = 'U')
BEGIN
  CREATE TABLE users (
    id          INT IDENTITY(1,1) PRIMARY KEY,
    email       NVARCHAR(255) UNIQUE NOT NULL,
    password    NVARCHAR(255) NOT NULL,
    role        NVARCHAR(20) NOT NULL DEFAULT 'student' CHECK(role IN ('student', 'doctor')),
    name        NVARCHAR(255) NOT NULL DEFAULT '',
    created_at  DATETIME2 DEFAULT SYSDATETIME()
  );
END
