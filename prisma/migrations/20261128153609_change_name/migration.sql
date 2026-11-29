/*
  Warnings:

  - You are about to drop the column `approveStatusId` on the `CarRentApproval` table. All the data in the column will be lost.
  - You are about to drop the `ApproveStatus` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `approvalStatusId` to the `CarRentApproval` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "CarRentApproval" DROP CONSTRAINT "CarRentApproval_approveStatusId_fkey";

-- AlterTable
ALTER TABLE "CarRentApproval" DROP COLUMN "approveStatusId",
ADD COLUMN     "approvalStatusId" TEXT NOT NULL;

-- DropTable
DROP TABLE "ApproveStatus";

-- CreateTable
CREATE TABLE "ApprovalStatus" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "ApprovalStatus_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "CarRentApproval" ADD CONSTRAINT "CarRentApproval_approvalStatusId_fkey" FOREIGN KEY ("approvalStatusId") REFERENCES "ApprovalStatus"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
