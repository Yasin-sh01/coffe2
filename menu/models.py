from django.db import models


class Product(models.Model):
    class Category(models.TextChoices):
        COFFEE = "coffee", "قهوه"
        HOT_BAR = "hot-bar", "بار گرم"
        COLD_BAR = "cold-bar", "بار سرد"
        CHILLED = "chilled", "نوشیدنی یخچالی"
        DESSERT = "dessert", "دسر"

    name = models.CharField("نام محصول", max_length=120)
    category = models.CharField("دسته‌بندی", max_length=20, choices=Category.choices)
    price = models.PositiveIntegerField("قیمت (تومان)")
    description = models.TextField("توضیحات", blank=True)
    image = models.ImageField("تصویر محصول", upload_to="products/", blank=True)
    image_url = models.URLField("نشانی تصویر جایگزین", blank=True)
    badge = models.CharField("برچسب", max_length=40, blank=True)
    options = models.JSONField(
        "گزینه‌های شخصی‌سازی",
        default=list,
        blank=True,
        help_text='نمونه: [{"label": "نوع شیر", "choices": ["پرچرب", "کم‌چرب"]}]',
    )
    is_available = models.BooleanField("موجود در منو", default=True)
    sort_order = models.PositiveIntegerField("ترتیب نمایش", default=0)
    created_at = models.DateTimeField("تاریخ ایجاد", auto_now_add=True)
    updated_at = models.DateTimeField("آخرین ویرایش", auto_now=True)

    class Meta:
        ordering = ["sort_order", "name"]
        verbose_name = "محصول"
        verbose_name_plural = "محصولات"

    def __str__(self):
        return self.name
