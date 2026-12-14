from django.contrib import admin

from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "price", "is_available", "sort_order", "updated_at")
    list_filter = ("category", "is_available")
    list_editable = ("price", "is_available", "sort_order")
    search_fields = ("name", "description")
    ordering = ("sort_order", "name")
    readonly_fields = ("created_at", "updated_at")
    fieldsets = (
        (None, {"fields": ("name", "category", "price", "description", "image", "image_url", "badge")}),
        ("گزینه‌ها و نمایش", {"fields": ("options", "is_available", "sort_order")}),
        ("زمان‌بندی", {"fields": ("created_at", "updated_at")}),
    )
