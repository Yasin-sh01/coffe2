import json
from pathlib import Path

from django.db import migrations


def load_initial_products(apps, schema_editor):
    Product = apps.get_model("menu", "Product")
    fixture_path = Path(__file__).resolve().parent.parent / "fixtures" / "initial_products.json"
    products = json.loads(fixture_path.read_text(encoding="utf-8"))
    Product.objects.using(schema_editor.connection.alias).bulk_create(
        [Product(**entry["fields"]) for entry in products]
    )


class Migration(migrations.Migration):
    dependencies = [
        ("menu", "0002_product_image_url"),
    ]

    operations = [
        migrations.RunPython(load_initial_products, migrations.RunPython.noop),
    ]
