from django.db import models

# Create your models here.
class Clients(models.Model):
    entity = models.CharField(max_length=200)
    code = models.CharField(max_length=200)
    year = models.IntegerField(default=0)
    cell_subs = models.CharField(max_length=200)
    internet_users = models.CharField(max_length=200)

    def __str__(self):
        return self.entity

    class Meta:
        verbose_name_plural = "Clients"