import React, { useState, useEffect } from 'react';
import { Job, JobType } from '../types';
import Button from './ui/Button';
import Modal from './ui/Modal';

interface CreateJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job | null;
  onSave: (jobData: Partial<Job>) => void;
}

const inputStyle = "mt-1 block w-full rounded-md border border-gray-300 bg-white shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:text-sm px-3 py-2 text-gray-900";

const CreateJobModal: React.FC<CreateJobModalProps> = ({ isOpen, onClose, job, onSave }) => {
  const [formData, setFormData] = useState<Partial<Job>>({});
  const [requirementsStr, setRequirementsStr] = useState('');

  const resetForm = () => {
    setFormData({
        title: '',
        company: '',
        location: '',
        type: JobType.FullTime,
        description: '',
        requirements: [],
    });
    setRequirementsStr('');
  };

  useEffect(() => {
    if (isOpen) {
        if (job) {
            setFormData(job);
            setRequirementsStr((job.requirements || []).join(', '));
        } else {
            resetForm();
        }
    }
  }, [job, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalData = {
        ...formData,
        requirements: requirementsStr.split(',').map(r => r.trim()).filter(Boolean),
    };
    onSave(finalData);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={job ? 'Edit Job Opening' : 'Post a New Job Opening'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Job Title</label>
            <input type="text" name="title" id="title" value={formData.title || ''} onChange={handleChange} className={inputStyle} required/>
        </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700">Company</label>
                <input type="text" name="company" id="company" value={formData.company || ''} onChange={handleChange} className={inputStyle} required/>
            </div>
            <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                <input type="text" name="location" id="location" value={formData.location || ''} onChange={handleChange} className={inputStyle} required/>
            </div>
        </div>
        <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700">Job Type</label>
            <select name="type" id="type" value={formData.type || JobType.FullTime} onChange={handleChange} className={inputStyle}>
                {Object.values(JobType).map(type => <option key={type} value={type}>{type}</option>)}
            </select>
        </div>
        <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea name="description" id="description" value={formData.description || ''} onChange={handleChange} rows={4} className={inputStyle} required></textarea>
        </div>
        <div>
            <label htmlFor="requirements" className="block text-sm font-medium text-gray-700">Requirements (comma-separated)</label>
            <input type="text" name="requirements" id="requirements" value={requirementsStr} onChange={(e) => setRequirementsStr(e.target.value)} className={inputStyle} placeholder="e.g., React, Node.js, SQL" />
        </div>
        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save Job</Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateJobModal;
