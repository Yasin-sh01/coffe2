from django.test import TestCase
from django.urls import reverse

from .models import Product


class MenuViewTests(TestCase):
    def test_existing_menu_products_are_seeded(self):
        self.assertEqual(Product.objects.count(), 28)
        self.assertTrue(Product.objects.filter(name="اسپرسو سینگل / دبل").exists())

    def test_menu_page_loads_static_assets_once(self):
        response = self.client.get(reverse("menu"))

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "/static/menu/style.css")
        self.assertEqual(response.content.count(b"/static/menu/app.js"), 1)

    def test_product_api_returns_available_products(self):
        Product.objects.all().delete()
        product = Product.objects.create(
            name="لاته",
            category=Product.Category.COFFEE,
            price=95000,
            description="قهوه و شیر",
            image_url="https://example.com/latte.jpg",
            options=[{"label": "نوع شیر", "choices": ["پرچرب", "کم‌چرب"]}],
        )
        Product.objects.create(
            name="ناموجود",
            category=Product.Category.DESSERT,
            price=1000,
            is_available=False,
        )

        response = self.client.get(reverse("product-list"))

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json(),
            [
                {
                    "id": product.pk,
                    "category": "coffee",
                    "name": "لاته",
                    "price": 95000,
                    "desc": "قهوه و شیر",
                    "image": "https://example.com/latte.jpg",
                    "badge": "",
                    "options": [{"label": "نوع شیر", "choices": ["پرچرب", "کم‌چرب"]}],
                }
            ],
        )

    def test_product_api_only_accepts_get(self):
        response = self.client.post(reverse("product-list"))

        self.assertEqual(response.status_code, 405)
