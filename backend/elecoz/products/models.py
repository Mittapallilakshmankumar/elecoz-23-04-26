from django.db import models

class Category(models.Model):
    # name = models.CharField(max_length=100)
    name = models.CharField(max_length=100, unique=True)
    image = models.ImageField(upload_to="categories/", null=True, blank=True)

    def __str__(self):
        return self.name



from django.utils.text import slugify

class Brand(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField(max_length=200)
    # code = models.CharField(max_length=200, blank=True)
    code = models.CharField(max_length=200, unique=True)

    price = models.FloatField()
    old_price = models.FloatField(null=True, blank=True)
    discount = models.CharField(max_length=50, blank=True)

    ampere = models.CharField(max_length=50, blank=True)
    poles = models.CharField(max_length=50, blank=True)
    breaking_capacity = models.CharField(max_length=50, blank=True)
    setting_type = models.CharField(max_length=50, blank=True)

    image = models.ImageField(upload_to='products/', blank=True, null=True)
    image2 = models.ImageField(upload_to='products/', null=True, blank=True)

    category = models.ForeignKey(Category, on_delete=models.CASCADE)

    # ✅ ADD THIS
    brand = models.ForeignKey(Brand, on_delete=models.CASCADE, null=True)

    def __str__(self):
        return self.name


