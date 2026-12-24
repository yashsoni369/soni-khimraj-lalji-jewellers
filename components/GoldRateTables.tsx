import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Fragment } from 'react';
import type { ServicePageContent } from '@/content/pages';
import { useCurrentRate } from '@/hooks/useGoldRate';
import { useIndiaToday } from '@/hooks/useIndiaToday';
import {
  formatDayMonth,
  formatInr,
  formatRateDate,
  PAST_DAYS,
  todayAndPast,
  type GoldHistoryDay,
  type GoldRate,
} from '@/lib/goldRate';

// Gold-rate page: per-gram rates, then today and the last 4 trading days. All of it comes from
// one rate: the route loader's (so it is in the server HTML), then any newer one the browser
// finds, together with the rate card. Without a rate, the tables are left out.

const WEIGHTS = [1, 8, 10, 100];
const SILVER_WEIGHTS = [1, 10, 100, 1000];
// fixed names, so the server and every browser write the same Marathi date
const MR_MONTHS = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'];
const marathiDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MR_MONTHS[Number(iso.slice(5, 7)) - 1]}`;
const gramsLabel = (g: number) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`);

const th = 'whitespace-nowrap py-3 pr-4 text-left text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[#c6aa78] last:pr-0';
const td = 'tabular whitespace-nowrap border-t border-brass/25 py-[clamp(10px,1.2vw,14px)] pr-4 text-[clamp(0.98rem,1.3vw,1.15rem)] text-glass last:pr-0';

const Change = ({ diff }: { diff: number }) => {
  if (diff === 0) return <span className="text-glass-soft">no change</span>;
  const up = diff > 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={`inline-flex items-center gap-0.5 ${up ? 'text-[#9fd8b4]' : 'text-[#f0b4a8]'}`}>
      <Icon size={14} aria-hidden="true" />
      <span className="sr-only">{up ? 'up' : 'down'} </span>
      {formatInr(Math.abs(diff))}
    </span>
  );
};

const DateCell = ({ date }: { date: string }) => (
  <th scope="row" className={`${td} text-left font-normal text-glass-soft`}>
    <time dateTime={date}>{formatDayMonth(date)}</time>
  </th>
);

const DayRow = ({ day, prev }: { day: GoldHistoryDay; prev?: GoldHistoryDay }) => (
  <tr>
    <DateCell date={day.date} />
    <td className={td}>{formatInr(day.k24)}</td>
    <td className={td}>
      {formatInr(day.k22)}
      {/* the day's 22K move sits under the price, like the rate card */}
      {prev && (
        <span className="block text-[0.8rem]">
          <Change diff={day.k22 - prev.k22} />
        </span>
      )}
    </td>
    <td className={td}>{formatInr(day.k18)}</td>
  </tr>
);

export const GoldRateTables = ({
  copy,
  rate: loaderRate,
  today: loaderToday,
}: {
  copy: NonNullable<ServicePageContent['rateTables']>;
  rate: GoldRate | null;
  /** India's date when the server rendered the page */
  today: string;
}) => {
  const rate = useCurrentRate(loaderRate);
  const indiaToday = useIndiaToday(loaderToday);
  if (!rate) return null;
  const { today, todayRate, closed, past } = todayAndPast(rate, indiaToday);

  return (
    <section aria-label="Gold rate tables" data-bg="#17392d" className="velvet-ground relative overflow-clip py-[clamp(56px,7vw,104px)]">
      <div className="wrap grid gap-[clamp(48px,6vw,88px)] lg:grid-cols-2">
        <div className="min-w-0">
          <h2 id="rate-per-gram" className="kicker text-brass-hi">
            {copy.perGramHeading}
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table aria-labelledby="rate-per-gram" className="w-full min-w-[340px] border-collapse border-b border-brass/25">
              <caption className="sr-only">
                Market gold rate on {formatRateDate(rate.date)} for 1, 8, 10 and 100 grams
              </caption>
              <thead>
                <tr>
                  <th scope="col" className={th}>Weight</th>
                  <th scope="col" className={th}>24K (999)</th>
                  <th scope="col" className={th}>22K (916)</th>
                  <th scope="col" className={th}>18K (750)</th>
                </tr>
              </thead>
              <tbody>
                {WEIGHTS.map((g) => (
                  <tr key={g}>
                    <th scope="row" className={`${td} text-left font-normal text-glass-soft`}>
                      {g} g
                    </th>
                    <td className={td}>{formatInr((rate.gold.k24.price * g) / 10)}</td>
                    <td className={td}>{formatInr((rate.gold.k22.price * g) / 10)}</td>
                    <td className={td}>{formatInr((rate.gold.k18.price * g) / 10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[0.9rem] leading-relaxed text-glass-soft">
            <time dateTime={rate.date}>{formatRateDate(rate.date)}</time> · {copy.perGramNote}
          </p>

          {/* Marathi rate line: searchers also type "आज सोन्याचा दर घाटकोपर". Without a rate for today it
              says so (keeping those words), then gives the most recently announced one. */}
          <div lang="mr" className="mt-10 font-deva">
            <h3 className="text-[1.05rem] font-semibold text-brass-hi">{copy.marathiHeading}</h3>
            <p className="mt-2 text-[0.98rem] leading-relaxed text-glass">
              {rate.date === today ? 'आज' : 'आज सोन्याचा दर जाहीर झालेला नाही. सर्वात अलीकडे जाहीर झालेला'} 22 कॅरेट (916) सोन्याचा दर {formatInr(rate.gold.k22.price)} प्रति 10 ग्रॅम, 24 कॅरेट (999){' '}
              {formatInr(rate.gold.k24.price)} आणि 18 कॅरेट (750) {formatInr(rate.gold.k18.price)} आहे (बाजार दर,{' '}
              {marathiDate(rate.date)}). GST आणि मजुरी वेगळी.
            </p>
          </div>

          {rate.silver && (
            <>
              <h2 id="rate-silver" className="kicker mt-14 text-brass-hi">
                {copy.silverHeading}
              </h2>
              <div className="mt-6 overflow-x-auto">
                <table aria-labelledby="rate-silver" className="w-full min-w-[300px] border-collapse border-b border-brass/25">
                  <caption className="sr-only">
                    Market 999 silver rate on {formatRateDate(rate.date)} for 1 gram, 10 grams, 100 grams and 1 kg
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col" className={th}>Weight</th>
                      <th scope="col" className={th}>Silver (999)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SILVER_WEIGHTS.map((g) => (
                      <tr key={g}>
                        <th scope="row" className={`${td} text-left font-normal text-glass-soft`}>
                          {gramsLabel(g)}
                        </th>
                        <td className={td}>{formatInr((rate.silver!.price * g) / 1000)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[0.9rem] leading-relaxed text-glass-soft">{copy.silverNote}</p>
            </>
          )}
        </div>

        <div className="min-w-0">
          <h2 id="rate-history" className="kicker text-brass-hi">
            {copy.historyHeading}
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table aria-labelledby="rate-history" className="w-full min-w-[340px] border-collapse border-b border-brass/25">
              <caption className="sr-only">
                Market gold rate per 10 grams for today and recent trading days, with the 22K change from the previous
              trading day where available
              </caption>
              <thead>
                <tr>
                  <th scope="col" className={th}>Date</th>
                  <th scope="col" className={th}>24K</th>
                  <th scope="col" className={th}>22K</th>
                  <th scope="col" className={th}>18K</th>
                </tr>
              </thead>
              <tbody>
                {todayRate ? (
                  <DayRow day={todayRate} prev={past[0]} />
                ) : (
                  <tr>
                    <DateCell date={today} />
                    <td colSpan={3} className={`${td} text-glass-soft`}>
                      {closed ? 'No market rate today' : 'Not published yet'}
                    </td>
                  </tr>
                )}
                {past.slice(0, PAST_DAYS).map((day, i) => (
                  <Fragment key={day.date}>
                    <DayRow day={day} prev={past[i + 1]} />
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[0.9rem] leading-relaxed text-glass-soft">{copy.historyNote}</p>
        </div>
      </div>
    </section>
  );
};
