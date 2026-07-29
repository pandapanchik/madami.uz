import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Statistika — bularni bemalol o'zgartirishingiz mumkin
const stats = [
  { key: "students", value: "500+", label: "talaba chet elda o'qimoqda", order: 1 },
  { key: "universities", value: "40+", label: "hamkor universitet", order: 2 },
  { key: "experience", value: "8 yil", label: "amaliy tajriba", order: 3 },
  { key: "visa", value: "95%", label: "viza muvaffaqiyati", order: 4 },
];

// Muvaffaqiyat hikoyalari — rasmlarni public/stories/ ga qo'ying yoki bo'sh qoldiring
const stories = [
  {
    name: "Nodira Abdullayeva",
    university: "Arizona State University",
    quote: "Hujjatlarimni tayyorlashda juda ko'p yordam berishdi. Endi orzuimdagi universitetdaman!",
    imageUrl: "/stories/student1.jpg",
    order: 1,
  },
  {
    name: "Javohir Karimov",
    university: "University of Texas",
    quote: "Viza suhbatiga shunday tayyorlashdiki, o'zimni juda ishonchli his qildim.",
    imageUrl: "/stories/student2.jpg",
    order: 2,
  },
  {
    name: "Malika Yusupova",
    university: "Community College of Denver",
    quote: "Grant topishda yordam berishdi — o'qish menga ancha arzonga tushdi.",
    imageUrl: "/stories/student3.jpg",
    order: 3,
  },
];

async function main() {
  // Statistikani upsert qilamiz (qayta ishga tushganda takrorlanmaydi)
  for (const s of stats) {
    await prisma.stat.upsert({
      where: { key: s.key },
      update: { value: s.value, label: s.label, order: s.order },
      create: s,
    });
  }

  // Hikoyalar faqat bo'sh bo'lsa qo'shiladi
  const count = await prisma.story.count();
  if (count === 0) {
    await prisma.story.createMany({ data: stories });
    console.log(`${stories.length} ta hikoya qo'shildi`);
  } else {
    console.log("Hikoyalar allaqachon mavjud — o'tkazib yuborildi");
  }

  console.log("Seed tugadi ✅");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
