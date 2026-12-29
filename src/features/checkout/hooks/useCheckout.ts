import { useEffect, useMemo, useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useCartStore } from '@/features/cart/store/useCartStore';
import { useWebSettingsStore } from '@/features/web-settings';
import { PARAGUAY_CITIES } from '../constants/cities.constants';
import {
  CheckoutFormValues,
  CityOption,
  ConfirmedOrderData,
  DepartmentLocation,
} from '../types/checkout.types';
import { checkoutService } from '../services/checkout.service';
import { locationsService } from '../services/locations.service';
import { buildOrderPayload, buildWhatsAppUrl } from '../utils/checkout.utils';

export const useCheckout = () => {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.getTotalPrice());
  const clearCart = useCartStore((state) => state.clearCart);

  const [departments, setDepartments] = useState<DepartmentLocation[]>([]);
  const [isLoadingLocations, setIsLoadingLocations] = useState(true);
  const [confirmedOrder, setConfirmedOrder] =
    useState<ConfirmedOrderData | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<CheckoutFormValues>({
    defaultValues: {
      fullName: '',
      phone: '',
      deliveryType: 'DELIVERY',
      departmentId: '',
      cityId: 'asuncion',
      address: '',
      reference: '',
      latitude: null,
      longitude: null,
      paymentMethod: 'SIPAP_TRANSFER',
      giftNote: '',
    },
    mode: 'onTouched',
  });

  const { watch, setValue, handleSubmit } = form;
  const deliveryType = watch('deliveryType');
  const departmentId = watch('departmentId');
  const cityId = watch('cityId');

  useEffect(() => {
    let isMounted = true;
    setIsLoadingLocations(true);

    locationsService
      .fetchActiveDepartments()
      .then((list) => {
        if (!isMounted || list.length === 0) return;
        setDepartments(list);
        const defaultDept = list[0];
        const defaultCity = defaultDept.cities[0];
        setValue('departmentId', defaultDept.id);
        if (defaultCity) {
          setValue('cityId', defaultCity.id);
        }
      })
      .catch(() => {
        // Fallback silencioso a PARAGUAY_CITIES si el backend aún no cargó
      })
      .finally(() => {
        if (isMounted) setIsLoadingLocations(false);
      });

    return () => {
      isMounted = false;
    };
  }, [setValue]);

  const selectedDepartment = useMemo(() => {
    if (departments.length === 0) return null;
    return departments.find((d) => d.id === departmentId) || departments[0];
  }, [departments, departmentId]);

  const availableCities: CityOption[] = useMemo(() => {
    if (selectedDepartment && selectedDepartment.cities.length > 0) {
      return selectedDepartment.cities.map((c) => ({
        id: c.id,
        name: c.name,
        deliveryFee: Number(c.effectiveDeliveryFee ?? 0),
        departmentName: selectedDepartment.name,
      }));
    }
    return PARAGUAY_CITIES;
  }, [selectedDepartment]);

  const selectedCity: CityOption = useMemo(() => {
    return (
      availableCities.find((c) => c.id === cityId) ||
      availableCities[0] ||
      PARAGUAY_CITIES[0]
    );
  }, [availableCities, cityId]);

  const deliveryFee = deliveryType === 'PICKUP' ? 0 : selectedCity.deliveryFee;
  const total = subtotal + deliveryFee;

  const onSubmit = async (data: CheckoutFormValues) => {
    if (items.length === 0) {
      setSubmitError('Tu carrito de compras está vacío.');
      return;
    }

    setSubmitError(null);

    try {
      // 1. Construir el payload tipado para el backend
      const payload = buildOrderPayload(data, items, selectedCity, deliveryFee);

      // 2. Registrar el pedido real en la base de datos a través de la API
      const savedOrder = await checkoutService.createOrder(payload);

      // 3. Generar la URL de WhatsApp con el número de orden oficial del backend y el teléfono configurado
      const boutiquePhone = useWebSettingsStore.getState().getCleanWhatsAppNumber();
      const whatsappUrl = buildWhatsAppUrl(
        savedOrder.orderNumber,
        data,
        items,
        selectedCity,
        subtotal,
        deliveryFee,
        total,
        boutiquePhone
      );

      const confirmed: ConfirmedOrderData = {
        orderNumber: savedOrder.orderNumber,
        customerName: data.fullName,
        phone: data.phone,
        deliveryType: data.deliveryType,
        cityName: selectedCity.name,
        address: data.address,
        reference: data.reference,
        coordinates:
          data.latitude && data.longitude
            ? { lat: data.latitude, lng: data.longitude }
            : null,
        paymentMethod: 'SIPAP_TRANSFER',
        giftNote: data.giftNote,
        subtotal,
        deliveryFee,
        total,
        items: items.map((i) => ({
          title: i.title,
          subtitle: i.subtitle,
          quantity: i.quantity,
          price: i.price,
          imageUrl: i.imageUrl,
        })),
        whatsappUrl,
      };

      startTransition(() => {
        setConfirmedOrder(confirmed);
        clearCart();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } catch (err: unknown) {
      let message =
        'Ocurrió un error al procesar tu pedido. Intenta nuevamente.';
      if (axios.isAxiosError(err)) {
        const serverMessage = err.response?.data?.message;
        if (Array.isArray(serverMessage)) {
          message = serverMessage.join(', ');
        } else if (typeof serverMessage === 'string') {
          message = serverMessage;
        } else if (err.message) {
          message = err.message;
        }
      } else if (err instanceof Error) {
        message = err.message;
      }
      setSubmitError(message);
    }
  };

  return {
    form,
    items,
    subtotal,
    deliveryType,
    deliveryFee,
    total,
    departments,
    availableCities,
    isLoadingLocations,
    selectedCity,
    confirmedOrder,
    submitError,
    isSubmitting: form.formState.isSubmitting || isPending,
    handleSubmit: handleSubmit(onSubmit),
  };
};
