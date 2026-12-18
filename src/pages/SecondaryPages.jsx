// src/pages/SecondaryPages.jsx
import { Link, useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Phone, MessageCircle, MapPin, ArrowLeft, ArrowRight, Wrench } from 'lucide-react';
import { GARAGE_CONFIG } from '@/utils/constants';
import { contactFormSchema } from '@/utils/validators';
import blogData from '@/data/blog.json';
import { BeforeAfterSlider } from '@/components/home/BeforeAfterSlider';
import { TeamSection, WhyChooseUsSection, OffersStripSection } from '@/components/home/HomeSections';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/FormFields';
import { LazyImage } from '@/components/ui/LazyImage';

export function GalleryPage() {
  const photos = [
    { title: 'Hydraulic Lift Bay 01', url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80&fm=webp' },
    { title: 'Pressurized Paint Booth', url: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80&fm=webp' },
    { title: '3D Laser Wheel Alignment', url: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80&fm=webp' },
    { title: 'ECU & CAN-Bus Diagnostics', url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80&fm=webp' },
    { title: '9H Ceramic Detailing Studio', url: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=800&q=80&fm=webp' },
    { title: 'Brake & Rotor Machining', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80&fm=webp' },
  ];

  return (
    <div>
      <title>{`Workshop Gallery | ${GARAGE_CONFIG.name}`}</title>
      <BeforeAfterSlider />
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <SectionHeader eyebrow="INSIDE THE FACILITY" title="Our 12-Bay Ahmedabad Workshop" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((p) => (
              <Card key={p.title} hover className="overflow-hidden">
                <LazyImage src={p.url} alt={p.title} width={640} height={400} className="h-56 w-full" />
                <div className="p-4 font-display font-bold">{p.title}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function AboutPage() {
  return (
    <div>
      <title>{`About Us | ${GARAGE_CONFIG.name}`}</title>
      <section className="bg-steel-900 py-16 text-white md:py-24 bg-workshop-grid">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <SectionHeader
            dark
            eyebrow="OUR STORY"
            title="Built By Engineers Tired Of Opaque Dealership Bills"
            description={`${GARAGE_CONFIG.name} was founded in ${GARAGE_CONFIG.city} 15 years ago with one mission: deliver dealer-grade diagnostics, factory-spec tools, and 100% honest INR pricing.`}
          />
        </div>
      </section>
      <WhyChooseUsSection />
      <TeamSection />
    </div>
  );
}

export function BlogListPage() {
  return (
    <div className="py-14 md:py-20">
      <title>{`Car Care Blog | ${GARAGE_CONFIG.name}`}</title>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="OWNER GUIDES"
          title="Car Care Tips For Indian Roads"
          description="Practical maintenance guides written by our master technicians."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blogData.map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="group block">
              <Card hover className="flex h-full flex-col overflow-hidden">
                <LazyImage src={post.image} alt={post.title} width={600} height={360} className="h-48 w-full" />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <Badge tone="amber">{post.category}</Badge>
                    <h2 className="mt-3 font-display text-xl font-bold group-hover:text-amber-dark dark:group-hover:text-amber">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--text-muted)]">{post.excerpt}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                    <span>{post.readTime}</span>
                    <span className="inline-flex items-center gap-1 text-amber-dark dark:text-amber font-bold">
                      Read <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams();
  const post = blogData.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Article not found</h1>
        <Link to="/blog" className="mt-4 inline-block"><Button>Back to Blog</Button></Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:py-20">
      <title>{`${post.title} | ${GARAGE_CONFIG.name}`}</title>
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)]">
        <ArrowLeft className="h-4 w-4" /> All Articles
      </Link>
      <div className="mt-6 space-y-4">
        <Badge tone="amber">{post.category}</Badge>
        <h1 className="text-3xl font-extrabold sm:text-5xl">{post.title}</h1>
        <p className="font-mono text-xs text-[var(--text-muted)]">
          {post.author} • {post.date} • {post.readTime}
        </p>
      </div>
      <div className="mt-8 overflow-hidden rounded-[20px]">
        <LazyImage src={post.image} alt={post.title} width={900} height={500} eager className="h-72 w-full sm:h-96" />
      </div>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--text-primary)]">
        {post.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
    </article>
  );
}

export function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(contactFormSchema) });

  const onSubmit = (data) => {
    toast.success(`Thanks ${data.name}! Our service advisor will call you within 15 minutes.`);
    reset();
  };

  return (
    <div className="py-14 md:py-20">
      <title>{`Contact Us | ${GARAGE_CONFIG.name}`}</title>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="GET IN TOUCH"
          title="Talk To A Service Advisor"
          description="Call, WhatsApp, or visit our SG Highway workshop in Ahmedabad."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Card className="p-6 md:p-8 lg:col-span-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input label="Your Name" placeholder="Rohan Patel" error={errors.name?.message} {...register('name')} />
              <Input label="Phone Number" placeholder="9825011223" error={errors.phone?.message} {...register('phone')} />
              <Input label="Car Brand & Model" placeholder="Hyundai Creta 2022" error={errors.carModel?.message} {...register('carModel')} />
              <Textarea label="How can we help?" placeholder="Describe your service or repair requirement..." error={errors.message?.message} {...register('message')} />
              <Button type="submit" size="lg" className="w-full">Request Callback</Button>
            </form>
          </Card>

          <div className="space-y-6 lg:col-span-6">
            <Card dark className="p-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-white">{GARAGE_CONFIG.name}</h2>
              <p className="flex items-start gap-2.5 text-sm text-muted-dark">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                <span>{GARAGE_CONFIG.address}</span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href={GARAGE_CONFIG.phoneHref}>
                  <Button size="md"><Phone className="h-4 w-4" /> {GARAGE_CONFIG.phone}</Button>
                </a>
                <a
                  href={`https://wa.me/${GARAGE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button variant="line" className="border-white/25 text-white">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </Button>
                </a>
              </div>
            </Card>
            <div className="overflow-hidden rounded-[20px] border border-[var(--border-line)]">
              <iframe title="Workshop Map" src={GARAGE_CONFIG.mapEmbedUrl} className="h-72 w-full border-0" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OffersPage() {
  return (
    <div>
      <title>{`Offers & Coupons | ${GARAGE_CONFIG.name}`}</title>
      <OffersStripSection />
      <div className="mx-auto max-w-[1320px] px-4 py-16 text-center">
        <h2 className="font-display text-3xl font-bold">Ready To Apply Your Coupon?</h2>
        <p className="mt-2 text-[var(--text-muted)]">
          Copy any code above and paste it in Step 4 of our 60-second booking wizard.
        </p>
        <Link to="/book" className="mt-6 inline-block">
          <Button size="lg">Book With Coupon</Button>
        </Link>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center space-y-6">
      <title>{`404 Page Not Found | ${GARAGE_CONFIG.name}`}</title>
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-steel-900 text-amber">
        <Wrench className="h-10 w-10" />
      </div>
      <h1 className="font-display text-5xl font-extrabold">404</h1>
      <p className="text-[var(--text-muted)]">
        Looks like this road is closed. Let&apos;s get you back to the main workshop.
      </p>
      <Link to="/">
        <Button size="lg">Back to Home</Button>
      </Link>
    </div>
  );
}
