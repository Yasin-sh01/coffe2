from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.http import require_GET

from .models import Product


def menu(request):
    return render(request, "menu/menu.html")


@require_GET
def product_list(request):
    products = Product.objects.filter(is_available=True)
    data = [
        {
            "id": product.pk,
            "category": product.category,
            "name": product.name,
            "price": product.price,
            "desc": product.description,
            "image": product.image.url if product.image else product.image_url,
            "badge": product.badge,
            "options": product.options,
        }
        for product in products
    ]
    return JsonResponse(data, safe=False)
