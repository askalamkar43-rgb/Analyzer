import { getAccessToken } from '@/lib/auth';
import { getHistoricalData, type CandlestickData } from '@/lib/upstox';
import { NextResponse } from 'next/server';
import { subMonths, format } from 'date-fns';

function calculateRSI(data: { price: number }[], period = 14) {
    let gains = 0;
    let losses = 0;

    for (let i = 1; i < data.length; i++) {
        const difference = data[i].price - data[i - 1].price;
        if (i <= period) {
            if (difference >= 0) {
                gains += difference;
            } else {
                losses -= difference;
            }
        }
    }

    let avgGain = gains / period;
    let avgLoss = losses / period;

    const rsiValues = new Array(data.length).fill(undefined);

    for (let i = period; i < data.length; i++) {
        if (i === period) {
            rsiValues[i] = 100 - (100 / (1 + avgGain / avgLoss));
        } else {
            const difference = data[i].price - data[i - 1].price;
            let currentGain = 0;
            let currentLoss = 0;

            if (difference >= 0) {
                currentGain = difference;
            } else {
                currentLoss = -difference;
            }

            avgGain = (avgGain * (period - 1) + currentGain) / period;
            avgLoss = (avgLoss * (period - 1) + currentLoss) / period;
            
            if (avgLoss === 0) {
              rsiValues[i] = 100;
            } else {
              const rs = avgGain / avgLoss;
              rsiValues[i] = 100 - (100 / (1 + rs));
            }
        }
    }
    return rsiValues;
}

function calculateMACD(data: { price: number }[], shortPeriod = 12, longPeriod = 26, signalPeriod = 9) {
    const prices = data.map(d => d.price);
    const macdResult = { macd: new Array(data.length).fill(undefined), signal: new Array(data.length).fill(undefined), histogram: new Array(data.length).fill(undefined) };

    const calcEMA = (arr: number[], period: number) => {
        const emaArr = new Array(arr.length).fill(0);
        const k = 2 / (period + 1);
        emaArr[0] = arr[0];
        for (let i = 1; i < arr.length; i++) {
            emaArr[i] = arr[i] * k + emaArr[i - 1] * (1 - k);
        }
        return emaArr;
    };
    
    const shortEMA = calcEMA(prices, shortPeriod);
    const longEMA = calcEMA(prices, longPeriod);
    
    for (let i = 0; i < prices.length; i++) {
        if (i >= longPeriod -1) {
            macdResult.macd[i] = shortEMA[i] - longEMA[i];
        }
    }

    const macdLine = macdResult.macd.filter(val => val !== undefined);
    const signalLine = calcEMA(macdLine, signalPeriod);
    
    let signalIndex = 0;
    for (let i = 0; i < macdResult.macd.length; i++) {
        if (macdResult.macd[i] !== undefined) {
            macdResult.signal[i] = signalLine[signalIndex];
            macdResult.histogram[i] = macdResult.macd[i] - signalLine[signalIndex];
            signalIndex++;
        }
    }

    return macdResult;
}

export async function GET(
  request: Request,
  { params }: { params: { instrumentKey: string } }
) {
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const { instrumentKey } = params;
  const toDate = format(new Date(), 'yyyy-MM-dd');
  const fromDate = format(subMonths(new Date(), 6), 'yyyy-MM-dd');

  try {
    const response = await getHistoricalData(instrumentKey, 'day', toDate, fromDate, token);
    const formattedData = response.data.candles.map((c: CandlestickData) => ({
      date: c[0].split('T')[0],
      price: c[4],
      volume: c[5],
    })).reverse(); // Reverse to have oldest data first for indicator calculation

    const rsi = calculateRSI(formattedData);
    const { macd, signal, histogram } = calculateMACD(formattedData);
    
    const dataWithIndicators = formattedData.map((d, i) => ({
      ...d,
      rsi: rsi[i],
      macd: macd[i],
      signal: signal[i],
      histogram: histogram[i],
    }));

    return NextResponse.json({ data: dataWithIndicators });
  } catch (error) {
    console.error(`Failed to fetch market data for ${instrumentKey}:`, error);
    return NextResponse.json({ error: 'Failed to fetch market data' }, { status: 500 });
  }
}
