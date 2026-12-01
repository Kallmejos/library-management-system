-- Transactional core schema additions and missing columns required by the current auth/book DTOs.
ALTER TABLE "User" ADD COLUMN "passwordHash" TEXT NOT NULL DEFAULT '';
ALTER TABLE "User" ALTER COLUMN "passwordHash" DROP DEFAULT;
ALTER TABLE "Book" ADD COLUMN "totalCopies" INTEGER NOT NULL DEFAULT 0;
CREATE TYPE "BorrowStatus" AS ENUM ('REQUESTED', 'APPROVED', 'REJECTED', 'BORROWED', 'RETURNED');
CREATE TYPE "BookingStatus" AS ENUM ('CONFIRMED', 'CANCELLED');
CREATE TABLE "BorrowRequest" (
 "id" TEXT NOT NULL, "userId" TEXT NOT NULL, "bookId" TEXT NOT NULL,
 "status" "BorrowStatus" NOT NULL DEFAULT 'REQUESTED',
 "requestedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "dueDate" TIMESTAMP(3) NOT NULL,
 "returnDate" TIMESTAMP(3), "fineAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
 "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
 CONSTRAINT "BorrowRequest_pkey" PRIMARY KEY ("id"),
 CONSTRAINT "BorrowRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT "BorrowRequest_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE INDEX "BorrowRequest_userId_idx" ON "BorrowRequest"("userId");
CREATE INDEX "BorrowRequest_bookId_idx" ON "BorrowRequest"("bookId");
CREATE INDEX "BorrowRequest_status_idx" ON "BorrowRequest"("status");
CREATE TABLE "Space" (
 "id" TEXT NOT NULL, "name" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "Space_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Space_name_key" ON "Space"("name");
CREATE TABLE "Booking" (
 "id" TEXT NOT NULL, "userId" TEXT NOT NULL, "spaceId" TEXT NOT NULL,
 "bookingDate" TIMESTAMP(3) NOT NULL, "startTime" TEXT NOT NULL, "endTime" TEXT NOT NULL,
 "status" "BookingStatus" NOT NULL DEFAULT 'CONFIRMED',
 "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
 CONSTRAINT "Booking_pkey" PRIMARY KEY ("id"),
 CONSTRAINT "Booking_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT "Booking_spaceId_fkey" FOREIGN KEY ("spaceId") REFERENCES "Space"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE INDEX "Booking_spaceId_bookingDate_status_idx" ON "Booking"("spaceId", "bookingDate", "status");
CREATE INDEX "Booking_userId_idx" ON "Booking"("userId");
