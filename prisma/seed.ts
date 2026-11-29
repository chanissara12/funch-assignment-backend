import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });
async function main() {
    //upsert role
    const usersRoles = [
        { id: "admin", name: "Admin" },
        { id: "user", name: "User" },
    ];

    for (const usersRole of usersRoles) {
        await prisma.usersRole.upsert({
            where: { id: usersRole.id },
            update: {},
            create: usersRole,
        });
    }

    //upsert admin user
    await prisma.users.create({
        data: {
            email: "admin@admin.com",
            name: "admin",
            password: "$scrypt$ln=17,r=8,p=1$IEmwQCWxR4CBMft2ZbUgEw$q6BnrvHYz99lbV7bjStKmqLXsQZx6rq3gaUphKg8cj8",
            role: "admin"
        },
    });

    //upsert country
    const countries = [
        { id: "th", name: "Thailand" },
        { id: "us", name: "United State of America" },
        { id: "uk", name: "United Kingdom" },
        { id: "jp", name: "Japan" },
        { id: "cn", name: "China" },
    ];

    for (const country of countries) {
        await prisma.countries.upsert({
            where: { id: country.id },
            update: {},
            create: country,
        });
    }

    //upsert brand
    const brands = [
        { id: "toyota", name: "Toyota" },
        { id: "honda", name: "Honda" },
        { id: "nissan", name: "Nissan" }
    ];

    for (const brand of brands) {
        await prisma.brands.upsert({
            where: { id: brand.id },
            update: {},
            create: brand,
        });
    }

    //upsert approveStatus
    const approveStatus = [
        { id: "pending", name: "Pending" },
        { id: "approve", name: "Approve" },
        { id: "reject", name: "Reject" }
    ];

    for (const status of approveStatus) {
        await prisma.approvalStatus.upsert({
            where: { id: status.id },
            update: {},
            create: status,
        });
    }

    //upsert cars
    const cars = [
        {
            name: "Toyota Yaris ATIV",
            perHourRentRate: 100,
            perDayRentRate: 1000,
            imgSrc: "https://www.toyota.co.th/media/product/series/grades/v/yarisativ/71/b266b46edf32041a3f5ac89b693faf81db5c12457282ed233840201ff2e3fc23.webp",
            countryId: "th",
            brandId: "toyota"
        },
        {
            name: "Toyota Corolla Cross",
            perHourRentRate: 120,
            perDayRentRate: 1200,
            imgSrc: "https://www.toyota.co.th/media/product/series/grades/v/corollacross/32/a0df31165f0ffac02ef607bac2896c2afecf8bf8cfe596918f6a811cba9f6470.webp",
            countryId: "th",
            brandId: "toyota"
        },
        {
            name: "Toyota bZ4X",
            perHourRentRate: 140,
            perDayRentRate: 1400,
            imgSrc: "https://www.toyota.co.th/media/product/series/grades/v/bz4x/32/2fb276e8013699ce286bc06f3a348f438d6112884b3590193cbe10ee9524e5c5.webp",
            countryId: "us",
            brandId: "toyota"
        },
        {
            name: "Toyota Camry",
            perHourRentRate: 90,
            perDayRentRate: 900,
            imgSrc: "https://www.toyota.co.th/media/product/series/grades/v/camry/41/1e50d82078063f8dde451969e323a2fbc79bdc81bf217e74d036218204e71765.webp",
            countryId: "jp",
            brandId: "toyota"
        },
        {
            name: "Honda City",
            perHourRentRate: 80,
            perDayRentRate: 800,
            imgSrc: "https://assets.honda.co.th/www-assets/model/2026/06/23/XlAYjLBg4hN6ZRAXgprzzbMqFZtVLwGf.png",
            countryId: "uk",
            brandId: "honda"
        },
        {
            name: "Honda Civic",
            perHourRentRate: 100,
            perDayRentRate: 1000,
            imgSrc: "https://www.checkraka.com/uploaded/logo/66/662594e7a191fd5308c19871fef31990.webp",
            countryId: "cn",
            brandId: "honda"
        },
        {
            name: "Honda Accord",
            perHourRentRate: 130,
            perDayRentRate: 1300,
            imgSrc: "https://www.honda.co.th/_next/image?url=https%3A%2F%2Fassets.honda.co.th%2Fwww-assets%2Fmodel%2F2026%2F05%2F08%2FFYm1fmPX5s2HRrIEk7A4nZtgV0ShPgXl.png&w=2048&q=75",
            countryId: "th",
            brandId: "honda"
        },
        {
            name: "Nissan Almera",
            perHourRentRate: 100,
            perDayRentRate: 1000,
            imgSrc: "https://www-asia.nissan-cdn.net/content/dam/Nissan/th/vehicles/VLP/new-almera/my26/car/Thumbnail.jpg",
            countryId: "th",
            brandId: "nissan"
        }
    ]

    for (const car of cars) {
        await prisma.cars.create({
            data: car
        });
    }
}
main()
    .then(async () => {
        await prisma.$disconnect();
        await pool.end();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        await pool.end();
        process.exit(1);
    });