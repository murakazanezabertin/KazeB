from django.urls import path

from . import api, views

app_name = "core"

urlpatterns = [
    path("api/home/", api.home_api, name="home_api"),
    path("api/i18n/translations/", api.translations_api, name="translations_api"),
    path("api/csrf/", api.csrf_api, name="csrf_api"),
    path("admin-dashboard/", views.admin_dashboard_page, name="admin_dashboard"),
    path("accounts/profile/", views.account_profile_page, name="account_profile"),
    path("", views.react_home, name="home"),
    path("how-it-works/", views.how_it_works, name="how_it_works"),
    path("terms/", views.terms, name="terms"),
    path("privacy/", views.privacy, name="privacy"),
    path("about/", views.about, name="about"),
    path("contact/", views.contact, name="contact"),
    path("faq/", views.faq, name="faq"),
    path("anti-scam/", views.anti_scam, name="anti_scam"),
]
