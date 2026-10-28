import { ExternalLink } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';
import { InstagramIcon } from './InstagramIcon';

export const InstagramFeed: React.FC = () => {
  return (
    <section className="py-16 bg-[#F8F7F3] border-t border-[#9B907B]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#9B907B] uppercase block">
              [ COMUNIDAD DIGITAL ]
            </span>
            <h3 className="text-xl sm:text-2xl font-serif text-[#1C1E1A]">
              Seguinos en Instagram
            </h3>
          </div>
          <a
            href="https://www.instagram.com/aceitemolua"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-[#1C1E1A] hover:text-[#9B907B] transition-colors"
          >
            <InstagramIcon className="w-4 h-4 text-[#9B907B]" />
            <span>@aceitemolua</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </a>
        </div>

        {/* 4 Photos Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {MOLUA_DATA.instagramFeed.map((item) => (
            <a
              key={item.id}
              href="https://www.instagram.com/aceitemolua"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-48 sm:h-64 rounded-xl overflow-hidden border border-[#9B907B]/20 shadow-sm block"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#161813]/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center text-white">
                <InstagramIcon className="w-6 h-6 text-[#C5A059] mb-2" />
                <span className="text-xs font-serif font-bold text-white mb-1">{item.title}</span>
                <span className="text-[10px] font-mono text-[#9B907B]">{item.tag}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
