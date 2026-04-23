from rest_framework import serializers
from .models import Order, OrderItem


# 🔹 OrderItem Serializer
class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'product_id', 'title', 'price', 'qty']


# 🔹 Order Serializer (with nested items)
class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True,)

    class Meta:
        model = Order
        fields = ['id', 'user_id', 'total','status', 'created_at', 'items']



# wishlist
from rest_framework import serializers
from .models import Wishlist

class WishlistSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wishlist
        fields = '__all__'