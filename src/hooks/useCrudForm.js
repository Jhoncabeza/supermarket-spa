import { useMemo, useState } from 'react';
import { getApiError } from '../services/api';

export default function useCrudForm({
  service,
  initialFormState,
  emptyItem,
  buildPayload = (formData) => formData,
  mapItemToFormData = (item) => item,
  createSuccessMessage,
  updateSuccessMessage,
  deleteSuccessMessage,
  saveErrorMessage,
  deleteErrorMessage,
  submitLabels
}) {
  const [formData, setFormData] = useState(initialFormState);
  const [editingItem, setEditingItem] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  const submitLabel = useMemo(
    () => (editingItem ? submitLabels.edit : submitLabels.create),
    [editingItem, submitLabels]
  );

  const clearFeedback = () => {
    setSubmitError('');
    setSubmitSuccess('');
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setFormData(emptyItem());
    setEditingItem(null);
    clearFeedback();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(mapItemToFormData(item));
    clearFeedback();
  };

  const handleSubmit = async (event, reload) => {
    event.preventDefault();
    setSaving(true);
    clearFeedback();

    try {
      if (editingItem) {
        await service.update(editingItem.id, buildPayload(formData, editingItem));
        setSubmitSuccess(updateSuccessMessage);
      } else {
        await service.create(buildPayload(formData));
        setSubmitSuccess(createSuccessMessage);
      }

      setFormData(emptyItem());
      setEditingItem(null);
      await reload();
    } catch (err) {
      setSubmitError(getApiError(err, saveErrorMessage));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (itemId, reload) => {
    clearFeedback();

    try {
      await service.remove(itemId);
      setSubmitSuccess(deleteSuccessMessage);
      await reload();
    } catch (err) {
      setSubmitError(getApiError(err, deleteErrorMessage));
    }
  };

  return {
    formData,
    editingItem,
    submitError,
    submitSuccess,
    saving,
    submitLabel,
    handleChange,
    handleEdit,
    handleSubmit,
    handleDelete,
    resetForm,
    setFormData
  };
}
