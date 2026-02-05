from db.database import SessionLocal, create_tables
from models.parts import Part
from models.compatibility import PartCompatibility

# Создаём таблицы, если их ещё нет
create_tables()


def seed_parts():
    db = SessionLocal()

    try:
        parts = []

        # 🔹 Масляный фильтр
        oil_filter = Part(
            article="OIL-001",
            name="Масляный фильтр",
            description="Фильтр предназначен для очистки моторного масла от продуктов износа двигателя.",
            price=500,
            image_url="https://www.rekon-russia.ru/upload/iblock/88f/88f8bdf8524546ca9a698fc4e2091bf4.jpeg",
            part_type="filter",
        )

        oil_filter.compatibility = [
            PartCompatibility(
                brand="Toyota",
                model="Camry",
                year_from=2015,
                year_to=2018,
            ),
            PartCompatibility(
                brand="Toyota",
                model="Corolla",
                year_from=2013,
                year_to=2019,
            ),
        ]

        parts.append(oil_filter)

        # 🔹 Тормозные колодки
        brake_pads = Part(
            article="BRK-002",
            name="Тормозные колодки",
            description="Комплект передних тормозных колодок для дисковой тормозной системы.",
            price=3200,
            image_url="https://cdn1.ozone.ru/s3/multimedia-m/6365623582.jpg",
            part_type="brakes",
        )

        brake_pads.compatibility = [
            PartCompatibility(
                brand="Hyundai",
                model="Solaris",
                year_from=2017,
                year_to=2022,
            ),
            PartCompatibility(
                brand="Kia",
                model="Rio",
                year_from=2016,
                year_to=2021,
            ),
        ]

        parts.append(brake_pads)

        # 🔹 Воздушный фильтр
        air_filter = Part(
            article="ENG-003",
            name="Воздушный фильтр",
            description="Воздушный фильтр двигателя, защищает мотор от пыли и грязи.",
            price=800,
            image_url="https://www.airoilfilter.com/wp-content/uploads/sites/8/2022/03/air-filter.jpg",
            part_type="filter",
        )

        air_filter.compatibility = [
            PartCompatibility(
                brand="Volkswagen",
                model="Polo",
                year_from=2014,
                year_to=2020,
            ),
        ]

        parts.append(air_filter)

        # 🔹 Свеча зажигания
        spark_plug = Part(
            article="SPK-004",
            name="Свеча зажигания",
            description="Свеча зажигания для бензиновых двигателей.",
            price=450,
            image_url="https://www.rekon-russia.ru/upload/resize_cache/iblock/c2c/500_500_1/c2cd2b177251135ea1d19f7f74663c3d.jpeg",
            part_type="engine",
        )

        spark_plug.compatibility = [
            PartCompatibility(
                brand="Renault",
                model="Logan",
                year_from=2012,
                year_to=2020,
            ),
        ]

        parts.append(spark_plug)

        # 🔹 Аккумулятор
        battery = Part(
            article="BAT-005",
            name="Аккумулятор",
            description="Автомобильный аккумулятор ёмкостью 60 А·ч.",
            price=5500,
            image_url="https://spb.akb.ru/uploads/products/big/86788-podmennyy_l3_obr_pol__(278x175x190)_70-75_ach.jpg",
            part_type="electric",
        )

        battery.compatibility = [
            PartCompatibility(
                brand="Ford",
                model="Focus",
                year_from=2011,
                year_to=2018,
            ),
        ]

        parts.append(battery)

                # 🔹 Щётки стеклоочистителя
        wipers = Part(
            article="WIP-006",
            name="Щётки стеклоочистителя",
            description="Комплект щёток стеклоочистителя для лобового стекла, обеспечивает чистоту и хорошую видимость.",
            price=700,
            image_url="https://cdn.vseinstrumenti.ru/images/goods/oborudovanie-dlya-avtoservisa-i-garazha/avtoaksessuary/1484811/1000x1000/51053076.jpg",
            part_type="wiper",
        )

        wipers.compatibility = [
            PartCompatibility(
                brand="Volkswagen",
                model="Passat",
                year_from=2016,
                year_to=2021,
            ),
            PartCompatibility(
                brand="Skoda",
                model="Octavia",
                year_from=2015,
                year_to=2022,
            ),
        ]

        parts.append(wipers)

        # 🔹 Ремень ГРМ
        timing_belt = Part(
            article="RBL-007",
            name="Ремень ГРМ",
            description="Ремень газораспределительного механизма для синхронизации работы двигателя.",
            price=1200,
            image_url="https://st.aestatic.net/items-img-19/R/I/I/O/743d22a0a2d19368729e9517894e10e6.jpg_960x960.jpg",
            part_type="belt",
        )

        timing_belt.compatibility = [
            PartCompatibility(
                brand="Renault",
                model="Duster",
                year_from=2015,
                year_to=2021,
            ),
            PartCompatibility(
                brand="Lada",
                model="Vesta",
                year_from=2016,
                year_to=2023,
            ),
        ]

        parts.append(timing_belt)

        # 🔹 Сцепление
        clutch = Part(
            article="CLT-008",
            name="Сцепление",
            description="Комплект сцепления для механической коробки передач.",
            price=8000,
            image_url="https://www.carpartsonline.co.il/images/products/og/b2bf6a9f970c70cf9d63f9a494862e87.jpg",
            part_type="clutch",
        )

        clutch.compatibility = [
            PartCompatibility(
                brand="Ford",
                model="Focus",
                year_from=2012,
                year_to=2018,
            ),
            PartCompatibility(
                brand="Opel",
                model="Astra",
                year_from=2011,
                year_to=2017,
            ),
        ]

        parts.append(clutch)

        # 🔹 Радиатор охлаждения
        radiator = Part(
            article="RAD-009",
            name="Радиатор охлаждения",
            description="Радиатор системы охлаждения двигателя, предотвращает перегрев.",
            price=4500,
            image_url="https://vyatskie-polyany.express-shina.ru/images/model/Radiator_ohlazhdeniya/Marshall/M4991013/M4991013.jpg",
            part_type="cooling",
        )

        radiator.compatibility = [
            PartCompatibility(
                brand="Toyota",
                model="RAV4",
                year_from=2014,
                year_to=2020,
            ),
        ]

        parts.append(radiator)

        # 🔹 Свеча накаливания
        glow_plug = Part(
            article="SPK-010",
            name="Свеча накаливания",
            description="Свеча накаливания для дизельных двигателей, облегчает холодный запуск.",
            price=600,
            image_url="https://cdn.vseinstrumenti.ru/images/goods/rashodnye-materialy-i-osnastka/rashodnye-materialy-dlya-avtomobilej-i-avtoservisnogo-oborudovaniya/6455623/1000x1000/194388159.jpg",
            part_type="engine",
        )

        glow_plug.compatibility = [
            PartCompatibility(
                brand="Mercedes-Benz",
                model="Sprinter",
                year_from=2013,
                year_to=2019,
            ),
            PartCompatibility(
                brand="Volkswagen",
                model="Transporter",
                year_from=2014,
                year_to=2020,
            ),
        ]

        parts.append(glow_plug)


        # 💾 Сохраняем всё
        db.add_all(parts)
        db.commit()

        print("✅ Parts with compatibility seeded successfully")

    except Exception as e:
        db.rollback()
        print("❌ Error while seeding parts:", e)

    finally:
        db.close()


if __name__ == "__main__":
    seed_parts()
