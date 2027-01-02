
import logging

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from django.conf import settings
from django.core.mail import send_mail

from .serializers import ContactMessageSerializer


logger = logging.getLogger(__name__)


class ContactMessageView(APIView):

    def post(self, request):

        serializer = ContactMessageSerializer(data=request.data)

        # Validate incoming data
        if serializer.is_valid():

            # Save message in database
            contact = serializer.save()

            # Prepare email
            subject = f"New Portfolio Message from {contact.name}"

            email_message = f"""
You received a new message from your portfolio.

Name: {contact.name}
Email: {contact.email}

Message:
{contact.message}
"""

            try:
                # Send email notification
                send_mail(
                    subject=subject,
                    message=email_message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[
                        settings.CONTACT_RECEIVER_EMAIL
                    ],
                    fail_silently=False,
                    reply_to=[contact.email],
                )

                return Response({
                    "success": True,
                    "message": "Your message has been sent successfully."
                }, status=status.HTTP_201_CREATED)

            except Exception:
                logger.exception("Portfolio contact email failed")

                return Response({
                    "success": True,
                    "message": "Your message was saved, but email notification failed."
                }, status=status.HTTP_201_CREATED)

        # Return validation errors
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
