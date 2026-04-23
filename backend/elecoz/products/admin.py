# from django.contrib import admin
# from .models import Product, Category, Brand   # ✅ ADD Brand


# class ProductAdmin(admin.ModelAdmin):
#     fields = [
#         'name',
#         'code',
#         'price',
#         'old_price',
#         'discount',
#         'ampere',
#         'poles',
#         'breaking_capacity',
#         'setting_type',
#         'image',
#         'image2',
#         'category',
#         'brand'   # ✅ ADD THIS
#     ]

#     def get_form(self, request, obj=None, **kwargs):
#         form = super().get_form(request, obj, **kwargs)
#         form.base_fields['code'].required = False
#         form.base_fields['setting_type'].required = False
#         return form


# admin.site.register(Product, ProductAdmin)
# admin.site.register(Category)
# admin.site.register(Brand)   # ✅ ADD THIS


from django.contrib import admin
from django.utils.html import format_html
from .models import Product, Category, Brand


# 🔹 CATEGORY ADMIN
@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'name')
    search_fields = ('name',)
    ordering = ('name',)


# 🔹 BRAND ADMIN
@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'slug')
    search_fields = ('name',)
    ordering = ('name',)


# 🔹 PRODUCT ADMIN
@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'name',
        'code',
        'price',
        'category',
        'brand',
        'image_preview'
    )

    search_fields = ('name', 'code')
    list_filter = ('category', 'brand')
    ordering = ('-id',)

    fields = [
        'name',
        'code',
        'price',
        'old_price',
        'discount',
        'ampere',
        'poles',
        'breaking_capacity',
        'setting_type',
        'image',
        'image2',
        'category',
        'brand'
    ]

    # 🔥 Make some fields optional in admin form
    def get_form(self, request, obj=None, **kwargs):
        form = super().get_form(request, obj, **kwargs)
        form.base_fields['code'].required = False
        form.base_fields['setting_type'].required = False
        return form

    # 🔥 Image preview in admin
    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" width="50" />', obj.image.url)
        return "-"
    image_preview.short_description = "Image"

