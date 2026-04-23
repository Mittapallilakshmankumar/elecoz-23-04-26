from django.http import JsonResponse
from .models import Product
from django.core.paginator import Paginator
# def get_products(request):
#     products = Product.objects.all()

#     data = []
#     for p in products:
#         data.append({
#             "id": p.id,
#             "name": p.name,
#             "code": p.code,
#             "price": p.price,
#             "old_price": p.old_price,
#             "discount": p.discount,

#             "ampere": p.ampere,
#             "poles": p.poles,
#             "breaking_capacity": p.breaking_capacity,
#             "setting_type": p.setting_type,

#             "category": p.category.name,  # ✅ NEW
#             "category_slug": p.category.name.lower().replace(" ", "-"),  # ✅ NEW

#             "image": p.image.url if p.image else None,
#         })

#     return JsonResponse(data, safe=False)
from django.http import JsonResponse
from .models import Product

# def get_products(request):
     
#     products = Product.objects.all()

#     data = []
#     for p in products:
#         data.append({
#             "id": p.id,
#             "name": p.name,
#             "code": p.code,
#             "price": p.price,
#             "old_price": p.old_price,
#             "discount": p.discount,

#             "ampere": p.ampere,
#             "poles": p.poles,
#             "breaking_capacity": p.breaking_capacity,
#             "setting_type": p.setting_type,

#             "category": p.category.name,
#             "category_slug": p.category.name.lower().replace(" ", "-"),

#             # ✅ ADD BRAND
#             "brand": p.brand.name if p.brand else "",

#             # "image": p.image.url if p.image else None,
#             # "image": "/media/products/product.jpg",
#             "image": "/media/" + str(p.image) if p.image else "/media/products/mccb.webp",

#             # ✅ ADD SELECTORS (FOR FILTERS)
#             "selectors": [
#                 p.ampere,
#                 p.poles,
#                 p.breaking_capacity,
#                 p.setting_type,
#                 p.brand.name if p.brand else ""
#             ]
#         })

#     return JsonResponse(data, safe=False)
# def get_products(request):
#     page = request.GET.get('page', 1)   # 👈 get page number

#     products = Product.objects.all()

#     paginator = Paginator(products, 10)   # 👈 10 per page
#     page_obj = paginator.get_page(page)

#     data = []
#     for p in page_obj:
#         data.append({
#             "id": p.id,
#             "name": p.name,
#             "code": p.code,
#             "price": p.price,
#             "old_price": p.old_price,
#             "discount": p.discount,

#             "ampere": p.ampere,
#             "poles": p.poles,
#             "breaking_capacity": p.breaking_capacity,
#             "setting_type": p.setting_type,

#             "category": p.category.name,
#             "category_slug": p.category.name.lower().replace(" ", "-"),

#             "brand": p.brand.name if p.brand else "",

#             "image": "/media/" + str(p.image) if p.image else "/media/products/mccb.webp",

#             "selectors": [
#                 p.ampere,
#                 p.poles,
#                 p.breaking_capacity,
#                 p.setting_type,
#                 p.brand.name if p.brand else ""
#             ]
#         })

#     return JsonResponse({
#         "total": paginator.count,
#         "total_pages": paginator.num_pages,
#         "current_page": page_obj.number,
#         "results": data
#     }, safe=False)
from django.http import JsonResponse
from django.core.paginator import Paginator
from .models import Product

def get_products(request):
    page = request.GET.get('page', 1)
    category = request.GET.get('category')

    products = Product.objects.all()

    if category:
        products = products.filter(category__name__icontains=category)

    paginator = Paginator(products, 10)
    page_obj = paginator.get_page(page)

    data = []
    for p in page_obj:
        data.append({
    "id": p.id,
    "name": p.name,
    "code": p.code or "",

    "price": p.price,
    "old_price": p.old_price,
    "discount": p.discount,

    "category": p.category.name,
    "category_slug": p.category.name.lower().replace(" ", "-"),  # ✅ FIX

    "image": p.image.url if p.image else "/media/products/mccb.webp",  # ✅ FIX

    "ampere": p.ampere,
    "poles": p.poles,
    "breaking_capacity": p.breaking_capacity,
    "setting_type": p.setting_type,

    "selectors": [
        p.ampere,
        p.poles,
        p.breaking_capacity,
        p.setting_type
    ]
})
        # data.append({
        #     "id": p.id,
        #     "name": p.name,
        #     "price": p.price,
        #     "category": p.category.name,
        # })

    return JsonResponse({
        "count": paginator.count,
        "results": data
    })
from .models import Category

def get_categories(request):
    categories = Category.objects.all()

    data = []
    for c in categories:
        data.append({
            "name": c.name,
            "slug": c.name.lower().replace(" ", "-"),
        })

    return JsonResponse(data, safe=False)


# import pandas as pd
# from django.http import JsonResponse
# from .models import Product, Category, Brand

# def import_products(request):
#     df = pd.read_excel("products.xlsx")

#     for _, row in df.iterrows():
#         category, _ = Category.objects.get_or_create(name=row["category"])
#         brand, _ = Brand.objects.get_or_create(name=row["brand"])

#         Product.objects.create(
#             name=row["name"],
#             code=row["code"],
#             price=row["price"],
#             old_price=row["old_price"],
#             discount=row["discount"],
#             ampere=row["ampere"],
#             poles=row["poles"],
#             breaking_capacity=row["breaking_capacity"],
#             setting_type=row["setting_type"],
#             category=category,
#             brand=brand
#         )

#     return JsonResponse({"message": "Products Imported Successfully"})



import pandas as pd
import os
from django.core.files import File
from django.http import JsonResponse
from .models import Product, Category, Brand

from django.conf import settings

# def import_products(request):
    
#     file_path = os.path.join(settings.BASE_DIR, "products.xlsx")
#     df = pd.read_excel(file_path)

#     for _, row in df.iterrows():
#         category, _ = Category.objects.get_or_create(name=row["category"])
#         brand, _ = Brand.objects.get_or_create(name=row["brand"])

#         product = Product(
#             name=row["name"],
#             code=row["code"],
#             price=row["price"],
#             old_price=row["old_price"],
#             discount=row["discount"],
#             ampere=row["ampere"],
#             poles=row["poles"],
#             breaking_capacity=row["breaking_capacity"],
#             setting_type=row["setting_type"],
#             category=category,
#             brand=brand
#         )

#         # ✅ IMAGE 1
#         img1 = row.get("image1")
#         if img1:
#             path1 = os.path.join("media", img1)
#             if os.path.exists(path1):
#                 with open(path1, "rb") as f:
#                     product.image.save(os.path.basename(path1), File(f), save=False)

#         # ✅ IMAGE 2 (optional)
#         img2 = row.get("image2")
#         if img2:
#             path2 = os.path.join("media", img2)
#             if os.path.exists(path2):
#                 with open(path2, "rb") as f:
#                     product.image2.save(os.path.basename(path2), File(f), save=False)

#         product.save()

#     return JsonResponse({"message": "Products Imported Successfully"})

# def import_products(request):
    
#     file_path = os.path.join(settings.BASE_DIR, "products.xlsx")
#     df = pd.read_excel(file_path)

#     for _, row in df.iterrows():
#         category_name = str(row.get("category", "")).strip()
#         brand_name = str(row.get("brand", "")).strip()

#        # ✅ CATEGORY SAFE
#        category = Category.objects.filter(name=category_name).first()
#        if not category:
#              category = Category.objects.create(name=category_name)

#        # ✅ BRAND SAFE
#        brand = Brand.objects.filter(name=brand_name).first()
#        if not brand:
#             brand = Brand.objects.create(name=brand_name)
#         # category, _ = Category.objects.get_or_create(name=row["category"])
#         # brand, _ = Brand.objects.get_or_create(name=row["brand"])

#         product = Product(
#             name=row["name"],
#             code=row["code"],
#             price=row["price"],
#             old_price=row["old_price"],
#             discount=row["discount"],
#             ampere=row["ampere"],
#             poles=row["poles"],
#             breaking_capacity=row["breaking_capacity"],
#             setting_type=row["setting_type"],
#             category=category,
#             brand=brand
#         )

#         # ✅ FIXED IMAGE FOR ALL
#         # product.image = "products/product.jpg"
#         img1 = row.get("image1")

#         if img1:
#             product.image = img1  

#         product.save()

#     return JsonResponse({"message": "Products Imported Successfully"})
# def import_products(request):
    
#     file_path = os.path.join(settings.BASE_DIR, "products.xlsx")
#     df = pd.read_excel(file_path)

    # for _, row in df.iterrows():

    #     category_name = str(row.get("category", "")).strip()
    #     brand_name = str(row.get("brand", "")).strip()

    #     category = Category.objects.filter(name=category_name).first()
    #     if not category:
    #         category = Category.objects.create(name=category_name)

    #     brand = Brand.objects.filter(name=brand_name).first()
    #     if not brand:
    #         brand = Brand.objects.create(name=brand_name)

    #     product = Product(
    #         name=row["name"],
    #         code=row["code"],
    #         price=row["price"],
    #         old_price=row["old_price"],
    #         discount=row["discount"],
    #         ampere=row["ampere"],
    #         poles=row["poles"],
    #         breaking_capacity=row["breaking_capacity"],
    #         setting_type=row["setting_type"],
    #         category=category,
    #         brand=brand
    #     )

    #     img1 = row.get("image1")
    #     if img1:
    #          product.image = f"products/{img1}"
    #         # product.image = img1

    #     product.save()
    
    # return JsonResponse({"message": "Products Imported Successfully"})

# def import_products(request):
    
#     file_path = os.path.join(settings.BASE_DIR, "products.xlsx")
#     df = pd.read_excel(file_path)

#     for _, row in df.iterrows():

#         # 🔴 SKIP DUPLICATE PRODUCTS (VERY IMPORTANT)
#         code = str(row.get("code", "")).strip()
#         if Product.objects.filter(code=code).exists():
#             continue

#         # ✅ CATEGORY
#         category_name = str(row.get("category", "")).strip()
#         category = Category.objects.filter(name=category_name).first()
#         if not category:
#             category = Category.objects.create(name=category_name)

#         # ✅ BRAND
#         brand_name = str(row.get("brand", "")).strip()
#         brand = Brand.objects.filter(name=brand_name).first()
#         if not brand:
#             brand = Brand.objects.create(name=brand_name)

#         # ✅ CREATE PRODUCT
#         product = Product(
#             name=row.get("name"),
#             code=code,
#             price=row.get("price"),
#             old_price=row.get("old_price"),
#             discount=row.get("discount"),
#             ampere=row.get("ampere"),
#             poles=row.get("poles"),
#             breaking_capacity=row.get("breaking_capacity"),
#             setting_type=row.get("setting_type"),
#             category=category,
#             brand=brand
#         )

#         # ✅ IMAGE
#         img1 = row.get("image1")
#         if img1:
#             product.image = f"products/{img1}"

#         product.save()

#     return JsonResponse({"message": "Products Imported Successfully"})
def import_products(request):
    
    file_path = os.path.join(settings.BASE_DIR, "products.xlsx")
    df = pd.read_excel(file_path)

    for _, row in df.iterrows():

        code = str(row.get("code", "")).strip()
         # 🔴 skip invalid
        if not code:
            continue

        # ✅ CATEGORY
        category_name = str(row.get("category", "")).strip()
        category = Category.objects.filter(name=category_name).first()
        if not category:
            category = Category.objects.create(name=category_name)

        # ✅ BRAND
        brand_name = str(row.get("brand", "")).strip()
        brand = Brand.objects.filter(name=brand_name).first()
        if not brand:
            brand = Brand.objects.create(name=brand_name)

        # 🔥 UPDATE OR CREATE
        product, created = Product.objects.update_or_create(
            code=code,   # 🔑 unique field
            defaults={
                "name": row.get("name"),
                "price": row.get("price"),
                "old_price": row.get("old_price"),
                "discount": row.get("discount"),
                "ampere": row.get("ampere"),
                "poles": row.get("poles"),
                "breaking_capacity": row.get("breaking_capacity"),
                "setting_type": row.get("setting_type"),
                "category": category,
                "brand": brand
            }
        )

        # ✅ IMAGE UPDATE
        img1 = row.get("image1")
        if img1:
            product.image = f"products/{img1}"
            product.save(update_fields=["image"])

    return JsonResponse({"message": "Products Imported (Updated + Created) Successfully"})


from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Product
from .serializers import ProductSerializer

@api_view(['GET'])
def get_single_product(request, id):
    try:
        product = Product.objects.get(id=id)
        serializer = ProductSerializer(product)
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"})


from rest_framework.views import APIView
from .models import Brand
from .serializers import BrandSerializer


class BrandAPIView(APIView):
    def get(self, request):
        brands = Brand.objects.all()
        serializer = BrandSerializer(brands, many=True)
        return Response(serializer.data)