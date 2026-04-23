from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Order, OrderItem,Wishlist
from .serializers import OrderSerializer,WishlistSerializer
from login.models import Cart
import razorpay


# ✅ CREATE PAYMENT
@api_view(['POST'])
def create_payment(request):
    try:
        amount = request.data.get("amount")

        if not amount:
            return Response({"error": "Amount required"}, status=400)

        client = razorpay.Client(
            auth=("rzp_test_SfjxhP3qc1PTMF", "0PP1VDLOwamaV64GEgChgmrS")
        )

        payment = client.order.create({
            "amount": int(amount) * 100,
            "currency": "INR",
            "payment_capture": 1
        })

        return Response(payment)

    except Exception as e:
        print("RAZORPAY ERROR:", str(e))
        return Response({"error": str(e)}, status=500)


# ✅ FINAL CHECKOUT (ONLY ONE)
@api_view(['POST'])
def checkout(request):
    user_id = request.data.get("user_id")
    payment_id = request.data.get("payment_id")
    order_id = request.data.get("razorpay_order_id")
    signature = request.data.get("razorpay_signature")

    client = razorpay.Client(
        auth=("rzp_test_SfjxhP3qc1PTMF", "0PP1VDLOwamaV64GEgChgmrS")
    )

    try:
        client.utility.verify_payment_signature({
            'razorpay_order_id': order_id,
            'razorpay_payment_id': payment_id,
            'razorpay_signature': signature
        })
        payment_verified = True
    except:
        payment_verified = False

    cart_items = Cart.objects.filter(user_id=user_id)

    total = sum(item.price * item.quantity for item in cart_items)

    status = "Completed" if payment_verified else "Failed"
    # 👇 ADD HERE
    print("USER ID:", user_id)
    print("PAYMENT ID:", payment_id)
    print("ORDER ID:", order_id)
    print("SIGNATURE:", signature)


    order = Order.objects.create(
        user_id=user_id,
        total=total,
        payment_id=payment_id,
        status=status
    )

    for item in cart_items:
        OrderItem.objects.create(
            order=order,
            product_id=item.product_id,
            title=item.title,
            price=item.price,
            qty=item.quantity
        )

    cart_items.delete()

    return Response({
        "message": "Order placed",
        "verified": payment_verified
    })


# ✅ GET ORDERS
@api_view(['GET'])
def get_orders(request):
    user_id = request.GET.get("user_id")

    if not user_id:
        return Response({"error": "user_id required"}, status=400)

    orders = Order.objects.filter(user_id=user_id).order_by('-id')
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)


# ✅ GET SINGLE ORDER
@api_view(['GET'])
def get_order_detail(request, order_id):
    try:
        order = Order.objects.get(id=order_id)
        serializer = OrderSerializer(order)
        return Response(serializer.data)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)

#wishlist
# views.py
# ✅ ADD TO WISHLIST
@api_view(['POST'])
def add_wishlist(request):
    serializer = WishlistSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Added to wishlist"})

    return Response(serializer.errors, status=400)


# ✅ GET WISHLIST
@api_view(['GET'])
def get_wishlist(request):
    user_id = request.GET.get("user_id")

    data = Wishlist.objects.filter(user_id=user_id)
    serializer = WishlistSerializer(data, many=True)

    return Response(serializer.data)


# ✅ DELETE ITEM
@api_view(['DELETE'])
def delete_wishlist(request, id):
    Wishlist.objects.filter(id=id).delete()
    return Response({"message": "Deleted"})


# ✅ CLEAR ALL
@api_view(['DELETE'])
def clear_wishlist(request):
    user_id = request.data.get("user_id")
    Wishlist.objects.filter(user_id=user_id).delete()
    return Response({"message": "Cleared"})