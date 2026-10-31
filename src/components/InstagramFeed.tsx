import { ExternalLink } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';
import { InstagramIcon } from './InstagramIcon';

export const InstagramFeed: React.FC = () => {
  return (
    <section className="py-20 bg-[#F8F7F3] dark:bg-[#121410] border-t border-[#9B907B]/15 dark:border-[#9B907B]/30 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] dark:text-[#C5A059] uppercase block font-semibold mb-1">
              [ COMUNIDAD DIGITAL ]
            </span>
            <h3 className="text-2xl sm:text-4xl font-serif text-[#1C1E1A] dark:text-[#F8F7F3]">
              Seguinos en Instagram
            </h3>
          </div>
          <a
            href="https://www.instagram.com/aceitemolua"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 text-sm sm:text-base font-mono tracking-wider text-[#1C1E1A] dark:text-[#F8F7F3] hover:text-[#9B907B] dark:hover:text-[#C5A059] transition-colors font-bold"
          >
            <InstagramIcon className="w-5 h-5 text-[#9B907B] dark:text-[#C5A059]" />
            <span>@aceitemolua</span>
            <ExternalLink className="w-4 h-4 opacity-70" />
          </a>
        </div>

        {/* 4 Photos Instagram Grid (Generous Height) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {MOLUA_DATA.instagramFeed.map((item) => (
            <a
              key={item.id}
              href="https://www.instagram.com/aceitemolua"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-[#9B907B]/20 dark:border-[#9B907B]/35 shadow-sm block"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#141712]/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center text-white">
                <InstagramIcon className="w-8 h-8 text-[#C5A059] mb-3" />
                <span className="text-base font-serif font-bold text-white mb-1.5">{item.title}</span>
                <span className="text-xs font-mono text-[#9B907B] dark:text-[#C5A059] uppercase">{item.tag}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
