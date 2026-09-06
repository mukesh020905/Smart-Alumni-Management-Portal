
import React, { useState, useEffect } from 'react';
import { Event, Speaker, AgendaItem } from '../types';
import Button from './ui/Button';
import Modal from './ui/Modal';

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: Event | null;
  onSave: (eventData: Partial<Event>) => void;
}

const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const CreateEventModal: React.FC<CreateEventModalProps> = ({ isOpen, onClose, event, onSave }) => {
  const [formData, setFormData] = useState<Partial<Event>>({});

  const resetForm = () => {
    setFormData({
        title: '',
        description: '',
        eventType: 'Workshop',
        purpose: 'Networking',
        date: new Date().toISOString(),
        location: '',
        image: '',
        capacity: undefined,
        audience: ['All'],
        speakers: [],
        agenda: []
    });
  };

  useEffect(() => {
    if (isOpen) {
        if (event) {
            setFormData({
                title: event.title,
                description: event.description,
                eventType: event.eventType,
                purpose: event.purpose,
                date: event.date,
                location: event.location,
                image: event.image,
                capacity: event.capacity,
                audience: event.audience || ['All'],
                speakers: event.speakers || [],
                agenda: event.agenda || [],
            });
        } else {
            resetForm();
        }
    }
  }, [event, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? (value ? parseInt(value, 10) : undefined) : value,
    }));
  };
  
  const handleAudienceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    const audienceValue = value as 'Alumni' | 'Faculty' | 'Student' | 'All';
    setFormData(prev => {
        let currentAudience = prev.audience || [];
        // Ensure 'All' and other options are mutually exclusive
        if (audienceValue === 'All') {
             return { ...prev, audience: checked ? ['All'] : [] };
        }
        currentAudience = currentAudience.filter(a => a !== 'All');

        if (checked) {
            return { ...prev, audience: [...currentAudience, audienceValue] };
        } else {
            return { ...prev, audience: currentAudience.filter(a => a !== audienceValue) };
        }
    });
  };


  const handleDynamicChange = (section: 'speakers' | 'agenda', index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
        const list = [...(prev[section] as any[] || [])];
        if (list[index]) {
            list[index] = { ...list[index], [name]: value };
        }
        return { ...prev, [section]: list };
    });
  };

  const addDynamicItem = (section: 'speakers' | 'agenda') => {
    const newItem = section === 'speakers'
        ? { id: `spk-${Date.now()}`, name: '', title: '', imageUrl: '' }
        : { id: `ag-${Date.now()}`, time: '', topic: '', description: '' };
    setFormData(prev => ({
        ...prev,
        [section]: [...(prev[section] as any[] || []), newItem],
    }));
  };

  const removeDynamicItem = (section: 'speakers' | 'agenda', index: number) => {
    setFormData(prev => ({
        ...prev,
        [section]: (prev[section] as any[] || []).filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  
  const inputStyle = "mt-1 block w-full rounded-md border border-gray-300 bg-white shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:text-sm px-3 py-2 text-gray-900";

  const getSafeDateValue = () => {
    const date = formData.date ? new Date(formData.date) : new Date();
    if (isNaN(date.getTime())) {
      const now = new Date();
      return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    }
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  };


  return (
    <Modal isOpen={isOpen} onClose={onClose} title={event ? 'Edit Event' : 'Create New Event'}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <fieldset className="space-y-4 p-4 border rounded-md">
            <legend className="text-lg font-semibold px-2">Core Details</legend>
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">Event Title</label>
                <input type="text" name="title" id="title" value={formData.title || ''} onChange={handleChange} className={inputStyle} required/>
            </div>
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                <textarea name="description" id="description" value={formData.description || ''} onChange={handleChange} rows={3} className={inputStyle} required></textarea>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="eventType" className="block text-sm font-medium text-gray-700">Event Type</label>
                    <select name="eventType" id="eventType" value={formData.eventType || 'Workshop'} onChange={handleChange} className={inputStyle}>
                        <option>Workshop</option><option>Seminar</option><option>Webinar</option>
                        <option>Reunion</option><option>Conference</option><option>Panel Talk</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="purpose" className="block text-sm font-medium text-gray-700">Purpose</label>
                    <select name="purpose" id="purpose" value={formData.purpose || 'Networking'} onChange={handleChange} className={inputStyle}>
                        <option>Networking</option><option>Mentorship</option>
                        <option>Career Guidance</option><option>Skill Development</option>
                    </select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date & Time</label>
                    <input type="datetime-local" name="date" id="date" value={getSafeDateValue()} onChange={handleChange} className={inputStyle} required/>
                </div>
                <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location / URL</label>
                    <input type="text" name="location" id="location" value={formData.location || ''} onChange={handleChange} className={inputStyle} required/>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="capacity" className="block text-sm font-medium text-gray-700">Max Participants (Optional)</label>
                    <input type="number" name="capacity" id="capacity" value={formData.capacity || ''} onChange={handleChange} className={inputStyle} placeholder="e.g., 50"/>
                </div>
                <div>
                    <label htmlFor="image" className="block text-sm font-medium text-gray-700">Image URL (Optional)</label>
                    <input type="url" name="image" id="image" value={formData.image || ''} onChange={handleChange} className={inputStyle} placeholder="https://example.com/image.png"/>
                </div>
            </div>
            <div>
                 <label className="block text-sm font-medium text-gray-700">Audience</label>
                 <div className="mt-2 flex flex-wrap gap-4">
                    {['All', 'Student', 'Alumni', 'Faculty'].map(aud => (
                        <label key={aud} className="flex items-center space-x-2">
                            <input type="checkbox" value={aud} checked={formData.audience?.includes(aud as any)} onChange={handleAudienceChange} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                            <span>{aud}</span>
                        </label>
                    ))}
                 </div>
            </div>
        </fieldset>

        <fieldset className="space-y-4 p-4 border rounded-md">
            <legend className="text-lg font-semibold px-2">Speakers</legend>
            {formData.speakers?.map((speaker, index) => (
                <div key={speaker.id} className="p-3 border rounded-md space-y-2 relative">
                    <Button type="button" variant="ghost" size="icon" className="absolute top-1 right-1 h-7 w-7" onClick={() => removeDynamicItem('speakers', index)}><Icon name="X" className="h-4 w-4" /></Button>
                    <div className="grid grid-cols-2 gap-2">
                        <input type="text" name="name" placeholder="Speaker Name" value={speaker.name} onChange={(e) => handleDynamicChange('speakers', index, e)} className={inputStyle} />
                        <input type="text" name="title" placeholder="Speaker Title" value={speaker.title} onChange={(e) => handleDynamicChange('speakers', index, e)} className={inputStyle} />
                    </div>
                </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => addDynamicItem('speakers')}><Icon name="Plus" className="h-4 w-4 mr-2" />Add Speaker</Button>
        </fieldset>
        
        <fieldset className="space-y-4 p-4 border rounded-md">
            <legend className="text-lg font-semibold px-2">Agenda</legend>
            {formData.agenda?.map((item, index) => (
                <div key={item.id} className="p-3 border rounded-md space-y-2 relative">
                    <Button type="button" variant="ghost" size="icon" className="absolute top-1 right-1 h-7 w-7" onClick={() => removeDynamicItem('agenda', index)}><Icon name="X" className="h-4 w-4" /></Button>
                    <div className="grid grid-cols-2 gap-2">
                        <input type="text" name="time" placeholder="Time (e.g., 10:00 AM)" value={item.time} onChange={(e) => handleDynamicChange('agenda', index, e)} className={inputStyle} />
                        <input type="text" name="topic" placeholder="Topic" value={item.topic} onChange={(e) => handleDynamicChange('agenda', index, e)} className={inputStyle} />
                    </div>
                    <textarea name="description" placeholder="Description (Optional)" value={item.description || ''} onChange={(e) => handleDynamicChange('agenda', index, e)} className={inputStyle} rows={2}></textarea>
                </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => addDynamicItem('agenda')}><Icon name="Plus" className="h-4 w-4 mr-2" />Add Agenda Item</Button>
        </fieldset>

        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateEventModal;
