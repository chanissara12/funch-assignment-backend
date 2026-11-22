import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });
async function main() {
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
        { id: "th", name: "ไทย" },
        { id: "us", name: "สหรัฐอเมริกา" },
        { id: "uk", name: "สหราชอาณาจักร" },
        { id: "jp", name: "ญี่ปุ่น" },
        { id: "cn", name: "จีน" },
    ];

    for (const country of countries) {
        await prisma.country.upsert({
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
        await prisma.brand.upsert({
            where: { id: brand.id },
            update: {},
            create: brand,
        });
    }

    //upsert cars
    const cars = [
        {
            name: "Toyota Yaris ATIV",
            per_hr_rent_rate: 100,
            per_day_rent_rate: 1000,
            img_src: "https://www.toyota.co.th/media/product/series/grades/v/yarisativ/71/b266b46edf32041a3f5ac89b693faf81db5c12457282ed233840201ff2e3fc23.webp",
            country_id: "th",
            brand_id: "toyota"
        },
        {
            name: "Toyota Corolla Cross",
            per_hr_rent_rate: 120,
            per_day_rent_rate: 1200,
            img_src: "https://www.toyota.co.th/media/product/series/grades/v/corollacross/32/a0df31165f0ffac02ef607bac2896c2afecf8bf8cfe596918f6a811cba9f6470.webp",
            country_id: "th",
            brand_id: "toyota"
        },
        {
            name: "Toyota bZ4X",
            per_hr_rent_rate: 140,
            per_day_rent_rate: 1400,
            img_src: "https://www.toyota.co.th/media/product/series/grades/v/bz4x/32/2fb276e8013699ce286bc06f3a348f438d6112884b3590193cbe10ee9524e5c5.webp",
            country_id: "us",
            brand_id: "toyota"
        },
        {
            name: "Toyota Camry",
            per_hr_rent_rate: 90,
            per_day_rent_rate: 900,
            img_src: "https://www.toyota.co.th/media/product/series/grades/v/camry/41/1e50d82078063f8dde451969e323a2fbc79bdc81bf217e74d036218204e71765.webp",
            country_id: "jp",
            brand_id: "toyota"
        },
        {
            name: "Honda City",
            per_hr_rent_rate: 80,
            per_day_rent_rate: 800,
            img_src: "https://assets.honda.co.th/www-assets/model/2026/06/23/XlAYjLBg4hN6ZRAXgprzzbMqFZtVLwGf.png",
            country_id: "uk",
            brand_id: "honda"
        },
        {
            name: "Honda Civic",
            per_hr_rent_rate: 100,
            per_day_rent_rate: 1000,
            img_src: "https://www.checkraka.com/uploaded/logo/66/662594e7a191fd5308c19871fef31990.webp",
            country_id: "cn",
            brand_id: "honda"
        },
        {
            name: "Honda Accord",
            per_hr_rent_rate: 130,
            per_day_rent_rate: 1300,
            img_src: "https://www.honda.co.th/_next/image?url=https%3A%2F%2Fassets.honda.co.th%2Fwww-assets%2Fmodel%2F2026%2F05%2F08%2FFYm1fmPX5s2HRrIEk7A4nZtgV0ShPgXl.png&w=2048&q=75",
            country_id: "th",
            brand_id: "honda"
        },
        {
            name: "Nissan Almera",
            per_hr_rent_rate: 100,
            per_day_rent_rate: 1000,
            img_src: "https://www-asia.nissan-cdn.net/content/dam/Nissan/th/vehicles/VLP/new-almera/my26/car/Thumbnail.jpg",
            country_id: "th",
            brand_id: "nissan"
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