-- CreateTable
CREATE TABLE "UsersRole" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "UsersRole_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Users" ADD CONSTRAINT "Users_role_fkey" FOREIGN KEY ("role") REFERENCES "UsersRole"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
