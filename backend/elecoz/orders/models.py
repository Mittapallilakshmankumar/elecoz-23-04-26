from django.db import models
# 🔹 ORDER MODEL
class Order(models.Model):
    user_id = models.IntegerField()
    total = models.FloatField()

    status = models.CharField(
        max_length=20,
        choices=[
            ("Pending", "Pending"),
            ("Processing", "Processing"),
            ("Completed", "Completed"),  # ✅ FIXED
            ("Failed", "Failed"),        # ✅ FIXED
        ],
        default="Pending"
    )

    # 🔥 ADD THIS
    payment_id = models.CharField(max_length=255, null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)


# 🔹 ORDER ITEM MODEL
class OrderItem(models.Model):
    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name='items'   # ✅ important for API
    )
    product_id = models.IntegerField()
    title = models.CharField(max_length=255)
    price = models.FloatField()
    qty = models.IntegerField()

    def __str__(self):
        return f"{self.title} ({self.qty})"

#wishlist
class Wishlist(models.Model):
    user_id = models.IntegerField()

    product_id = models.IntegerField()
    title = models.CharField(max_length=255)
    code = models.CharField(max_length=100, null=True, blank=True)
    brand = models.CharField(max_length=100, null=True, blank=True)

    price = models.FloatField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)