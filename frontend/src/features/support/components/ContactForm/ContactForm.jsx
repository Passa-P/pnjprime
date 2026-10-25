import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Button from '@/components/ui/Button/Button';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Pesan berhasil dikirim. Tim kami akan segera menghubungi Anda.');
  };

  return (
    <Card variant="noBorder" className={styles.card}>
      <h1 className={styles.formTitle}>Kirim Pesan kepada Kami</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <Input label="Nama Lengkap" placeholder="Nama Anda" name="fullName" />
        <Input
          label="Email"
          type="email"
          placeholder="email@contoh.com"
          name="email"
        />
        <Input label="Subjek" placeholder="Subjek pesan Anda" name="subject" />
        <Textarea
          label="Pesan Anda"
          placeholder="Tuliskan pesan Anda di sini..."
          name="message"
          rows={5}
        />
        <div className={styles.buttonWrapper}>
          <Button variant="yellowDarkText" type="submit" icon="arrow">
            Kirim Pesan
          </Button>
        </div>
      </form>
    </Card>
  );
}
