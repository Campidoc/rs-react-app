import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { formSchema, type FormData } from '../../schemas/formSchema';
import { useSubmissionStore } from '../../store/submissionStore';
import { useCountries } from '../../hooks/useCountries';
import './FormStyles.css';

interface RHFZodFormProps {
  onSuccess: () => void;
}

export const RHFZodForm = ({ onSuccess }: RHFZodFormProps) => {
  const { register, handleSubmit, formState: { errors, isValid }, setValue, watch } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
  });

  const addSubmission = useSubmissionStore((state) => state.addSubmission);
  const { countries, loading: countriesLoading } = useCountries();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const password = watch('password');

  const getPasswordStrength = (pass: string) => {
    if (!pass) return null;
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    
    if (score <= 2) return { text: 'Weak', color: '#ef4444' };
    if (score <= 4) return { text: 'Medium', color: '#f59e0b' };
    return { text: 'Strong', color: '#10b981' };
  };

  const onSubmit = (data: FormData) => {
    addSubmission(data);
    onSuccess();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const validTypes = ['image/jpeg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      alert('Only PNG and JPEG images are allowed');
      return;
    }
    
    if (file.size > 2 * 1024 * 1024) {
      alert('Image size must be less than 2MB');
      return;
    }
    
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setImagePreview(base64);
      setValue('image', base64);
    };
    reader.readAsDataURL(file);
  };

  const strength = getPasswordStrength(password);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form">
      <div className="form-field">
        <label htmlFor="rhf-name">Name *</label>
        <input id="rhf-name" {...register('name')} />
        {errors.name && <span className="error">{errors.name.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="rhf-age">Age *</label>
        <input id="rhf-age" type="number" {...register('age', { valueAsNumber: true })} />
        {errors.age && <span className="error">{errors.age.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="rhf-email">Email *</label>
        <input id="rhf-email" type="email" {...register('email')} />
        {errors.email && <span className="error">{errors.email.message}</span>}
      </div>

      <div className="form-field">
        <label>Gender *</label>
        <div className="radio-group">
          <label><input type="radio" value="male" {...register('gender')} /> Male</label>
          <label><input type="radio" value="female" {...register('gender')} /> Female</label>
          <label><input type="radio" value="other" {...register('gender')} /> Other</label>
        </div>
        {errors.gender && <span className="error">{errors.gender.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="rhf-country">Country *</label>
        <select id="rhf-country" {...register('country')} disabled={countriesLoading}>
          <option value="">Select a country</option>
          {countries.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.country && <span className="error">{errors.country.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="rhf-password">Password *</label>
        <input id="rhf-password" type="password" {...register('password')} />
        {strength && (
          <div className="password-strength">
            <span>Strength: </span>
            <span style={{ color: strength.color, fontWeight: 'bold' }}>{strength.text}</span>
          </div>
        )}
        {errors.password && <span className="error">{errors.password.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="rhf-confirmPassword">Confirm Password *</label>
        <input id="rhf-confirmPassword" type="password" {...register('confirmPassword')} />
        {errors.confirmPassword && <span className="error">{errors.confirmPassword.message}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="rhf-image">Profile Image (PNG/JPEG, max 2MB) *</label>
        <input
          id="rhf-image"
          type="file"
          accept="image/png,image/jpeg"
          onChange={handleImageChange}
        />
        {imagePreview && <img src={imagePreview} alt="Preview" className="image-preview" />}
        {errors.image && <span className="error">{errors.image.message}</span>}
      </div>

      <div className="form-field checkbox">
        <label>
          <input type="checkbox" {...register('terms')} />
          I accept the Terms and Conditions *
        </label>
        {errors.terms && <span className="error">{errors.terms.message}</span>}
      </div>

      <button type="submit" disabled={!isValid}>
        Submit
      </button>
    </form>
  );
};