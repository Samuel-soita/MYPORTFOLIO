import { motion } from 'framer-motion';

/** CV-style section heading: a small numbered label, the title, and a hairline rule. */
export const SectionHeading = ({ index, title, kicker }: { index: string; title: string; kicker?: string }) => (
    <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4 }}
        className="mb-10"
    >
        <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-holographic-cyan/80">{index}</span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">{title}</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </div>
        {kicker && <p className="mt-3 text-sm text-gray-400 max-w-2xl">{kicker}</p>}
    </motion.div>
);
