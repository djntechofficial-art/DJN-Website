import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  Package,
  ShoppingBag,
  Truck,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Download,
  Layers,
  Gamepad2,
  Disc,
  Flame,
  ChevronRight,
  MapPin,
  Clock,
  IndianRupee,
  Boxes,
  Plus,
  ShieldCheck,
  FileSpreadsheet,
} from 'lucide-react';
import { Product, Order, SiteConfig } from '../types/store';

interface AdminAnalyticsProps {
  products: Product[];
  orders: Order[];
  siteConfig: SiteConfig;
  onNavigateTab?: (tab: 'products' | 'orders' | 'content') => void;
}

export const AdminAnalytics: React.FC<AdminAnalyticsProps> = ({
  products,
  orders,
  siteConfig,
  onNavigateTab,
}) => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d' | 'all'>('7d');
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [chartView, setChartView] = useState<'area' | 'bar'>('bar');

  // Business Owner Analytics Calculation
  const stats = useMemo(() => {
    // 1. REVENUE & FINANCIAL SUMMARY
    const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
    const confirmedOrders = orders.filter((o) => o.status === 'Confirmed');
    const inTransitOrders = orders.filter(
      (o) => o.status === 'Dispatched' || o.status === 'Out for Delivery'
    );
    const deliveredOrders = orders.filter((o) => o.status === 'Delivered');

    const inTransitRevenue = inTransitOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const pendingPackingRevenue = confirmedOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const deliveredRevenue = deliveredOrders.reduce((sum, o) => sum + (o.total || 0), 0);

    const averageOrderValue = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;
    const deliverySuccessRate =
      orders.length > 0
        ? Math.round((deliveredOrders.length / orders.length) * 100)
        : 100;

    // 2. INVENTORY CAPITAL & ASSET VALUATION
    const totalStockValue = products.reduce((sum, p) => sum + (p.price || 0), 0);
    const totalMrpValue = products.reduce((sum, p) => sum + (p.mrp || 0), 0);
    const totalDiscountSavings = totalMrpValue - totalStockValue;
    const avgDiscountPercent = Math.round(
      products.reduce((sum, p) => sum + (p.discountPercent || 0), 0) / (products.length || 1)
    );

    // 3. STORE ACTION ITEMS (All products are permanently available)
    const lowStockItems: Product[] = [];

    // 4. REAL SALES & TOP EARNERS LEADERBOARD
    const itemSalesMap = new Map<
      string,
      { product: Product; unitsSold: number; totalEarned: number }
    >();
    let totalItemsSold = 0;

    orders.forEach((order) => {
      (order.items || []).forEach((cartItem) => {
        if (!cartItem?.product?.id) return;
        const pid = cartItem.product.id;
        const qty = Number(cartItem.quantity) || 1;
        const itemPrice = Number(cartItem.product.price) || 0;
        totalItemsSold += qty;

        const existing = itemSalesMap.get(pid);
        if (existing) {
          existing.unitsSold += qty;
          existing.totalEarned += itemPrice * qty;
        } else {
          itemSalesMap.set(pid, {
            product: cartItem.product,
            unitsSold: qty,
            totalEarned: itemPrice * qty,
          });
        }
      });
    });

    const realOrderedList = Array.from(itemSalesMap.values()).sort(
      (a, b) => b.totalEarned - a.totalEarned || b.unitsSold - a.unitsSold
    );

    // Top sellers list: real orders first, then fill with high-value stock items
    const topSellers = [
      ...realOrderedList.map((item, idx) => ({
        ...item.product,
        unitsSold: item.unitsSold,
        totalEarned: item.totalEarned,
        trendingRank: idx + 1,
        isRealSale: true,
      })),
      ...products
        .filter((p) => !itemSalesMap.has(p.id))
        .sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0) || b.price - a.price)
        .slice(0, Math.max(0, 6 - realOrderedList.length))
        .map((p, idx) => ({
          ...p,
          unitsSold: 0,
          totalEarned: p.price,
          trendingRank: realOrderedList.length + idx + 1,
          isRealSale: false,
        })),
    ].slice(0, 6);

    // 5. CUSTOMER GEOGRAPHY (Where are orders coming from?)
    const cityMap = new Map<string, { city: string; state: string; count: number; total: number }>();
    orders.forEach((o) => {
      const city = o.customer?.city?.trim() || 'Direct Store Order';
      const state = o.customer?.state?.trim() || 'India';
      const key = `${city}-${state}`;
      const existing = cityMap.get(key);
      if (existing) {
        existing.count += 1;
        existing.total += o.total || 0;
      } else {
        cityMap.set(key, {
          city,
          state,
          count: 1,
          total: o.total || 0,
        });
      }
    });

    const topCities = Array.from(cityMap.values())
      .sort((a, b) => b.total - a.total || b.count - a.count)
      .slice(0, 5);

    // 6. INVENTORY CATEGORY BREAKDOWN
    const consoles = products.filter((p) => p.category === 'consoles');
    const handhelds = products.filter((p) => p.category === 'playstation_handheld');
    const controllers = products.filter((p) => p.category === 'controllers');
    const games = products.filter((p) => p.category === 'preowned_games');
    const gamesLoaded = products.filter((p) => p.category === 'gamesloaded');
    const accessories = products.filter((p) => p.category === 'accessories');

    const consolesVal = consoles.reduce((s, p) => s + p.price, 0);
    const handheldsVal = handhelds.reduce((s, p) => s + p.price, 0);
    const controllersVal = controllers.reduce((s, p) => s + p.price, 0);
    const gamesVal = games.reduce((s, p) => s + p.price, 0);
    const gamesLoadedVal = gamesLoaded.reduce((s, p) => s + p.price, 0);
    const accessoriesVal = accessories.reduce((s, p) => s + p.price, 0);

    // 7. SALES TIMELINE FOR OWNER (Daily / Weekly Breakdown)
    const now = Date.now();
    const parsedOrders = orders
      .map((o) => {
        const orderTime = new Date(o.date).getTime();
        return {
          ...o,
          timestamp: isNaN(orderTime) ? now : orderTime,
        };
      })
      .sort((a, b) => a.timestamp - b.timestamp);

    let trajectoryPoints: { label: string; date: string; revenue: number; orders: number }[] = [];

    if (timeframe === '7d') {
      const days = 7;
      let running = 0;
      trajectoryPoints = Array.from({ length: days }).map((_, idx) => {
        const dayOffset = days - 1 - idx;
        const d = new Date(now - dayOffset * 86400000);
        const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
        const dayEnd = dayStart + 86400000;

        const dayOrders = parsedOrders.filter((o) => o.timestamp >= dayStart && o.timestamp < dayEnd);
        const dayRev = dayOrders.reduce((sum, o) => sum + (o.total || 0), 0);
        running += dayRev;

        const weekday = d.toLocaleDateString('en-IN', { weekday: 'short' });
        const dateStr = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });

        return {
          label: idx === days - 1 ? 'Today' : `${weekday} ${d.getDate()}`,
          date: `${weekday}, ${dateStr}`,
          revenue: chartView === 'area' ? running : dayRev,
          orders: dayOrders.length,
        };
      });
      if (chartView === 'area' && running < totalRevenue) {
        trajectoryPoints[trajectoryPoints.length - 1].revenue = totalRevenue;
        trajectoryPoints[trajectoryPoints.length - 1].orders = Math.max(
          trajectoryPoints[trajectoryPoints.length - 1].orders,
          orders.length
        );
      }
    } else if (timeframe === '30d') {
      const days = 30;
      let running = 0;
      trajectoryPoints = Array.from({ length: days }).map((_, idx) => {
        const dayOffset = days - 1 - idx;
        const d = new Date(now - dayOffset * 86400000);
        const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
        const dayEnd = dayStart + 86400000;

        const dayOrders = parsedOrders.filter((o) => o.timestamp >= dayStart && o.timestamp < dayEnd);
        const dayRev = dayOrders.reduce((sum, o) => sum + (o.total || 0), 0);
        running += dayRev;

        const weekday = d.toLocaleDateString('en-IN', { weekday: 'short' });
        const dateStr = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
        const isToday = idx === days - 1;
        const isFirst = idx === 0;
        const isTick = idx % 5 === 0;

        return {
          label: isToday ? 'Today' : (isFirst || isTick ? `${d.getDate()} ${d.toLocaleDateString('en-IN', { month: 'short' })}` : ''),
          date: `${weekday}, ${dateStr}`,
          revenue: chartView === 'area' ? running : dayRev,
          orders: dayOrders.length,
        };
      });
      if (chartView === 'area' && running < totalRevenue) {
        trajectoryPoints[trajectoryPoints.length - 1].revenue = totalRevenue;
        trajectoryPoints[trajectoryPoints.length - 1].orders = Math.max(
          trajectoryPoints[trajectoryPoints.length - 1].orders,
          orders.length
        );
      }
    } else if (timeframe === '90d') {
      const months = 3;
      let running = 0;
      trajectoryPoints = Array.from({ length: months }).map((_, idx) => {
        const mOffset = months - 1 - idx;
        const d = new Date();
        d.setMonth(d.getMonth() - mOffset);
        const mStart = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
        const mEnd = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59).getTime();

        const mOrders = parsedOrders.filter((o) => o.timestamp >= mStart && o.timestamp <= mEnd);
        const mRev = mOrders.reduce((sum, o) => sum + (o.total || 0), 0);
        running += mRev;

        return {
          label: d.toLocaleDateString('en-IN', { month: 'short' }),
          date: d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
          revenue: chartView === 'area' ? running : mRev,
          orders: mOrders.length,
        };
      });
      if (chartView === 'area' && running < totalRevenue) {
        trajectoryPoints[trajectoryPoints.length - 1].revenue = totalRevenue;
        trajectoryPoints[trajectoryPoints.length - 1].orders = Math.max(
          trajectoryPoints[trajectoryPoints.length - 1].orders,
          orders.length
        );
      }
    } else {
      let running = 0;
      const count = 4;
      const firstTime = parsedOrders.length > 0 ? parsedOrders[0].timestamp : now - 30 * 86400000;
      const span = Math.max(86400000 * 7, now - firstTime);
      const step = span / count;

      trajectoryPoints = Array.from({ length: count }).map((_, idx) => {
        const tStart = firstTime + idx * step;
        const tEnd = firstTime + (idx + 1) * step;

        const periodOrders = parsedOrders.filter((o) => o.timestamp >= tStart && o.timestamp <= tEnd);
        const pRev = periodOrders.reduce((sum, o) => sum + (o.total || 0), 0);
        running += pRev;

        return {
          label: idx === count - 1 ? 'Latest' : `Phase ${idx + 1}`,
          date: new Date(tEnd).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
          revenue: chartView === 'area' ? running : pRev,
          orders: periodOrders.length,
        };
      });
      if (chartView === 'area') {
        trajectoryPoints[trajectoryPoints.length - 1].revenue = totalRevenue;
        trajectoryPoints[trajectoryPoints.length - 1].orders = Math.max(
          trajectoryPoints[trajectoryPoints.length - 1].orders,
          orders.length
        );
      }
    }

    return {
      totalRevenue,
      inTransitRevenue,
      pendingPackingRevenue,
      deliveredRevenue,
      averageOrderValue,
      deliverySuccessRate,
      totalStockValue,
      totalMrpValue,
      totalDiscountSavings,
      avgDiscountPercent,
      confirmedOrders,
      inTransitOrders,
      deliveredOrders,
      lowStockItems,
      topSellers,
      totalItemsSold,
      topCities,
      consoles,
      handhelds,
      controllers,
      games,
      gamesLoaded,
      accessories,
      consolesVal,
      handheldsVal,
      controllersVal,
      gamesVal,
      gamesLoadedVal,
      accessoriesVal,
      trajectoryPoints,
    };
  }, [products, orders, timeframe, chartView]);

  // Export Store Orders & Financial Report (Clean CSV for Accounting)
  const handleExportOwnerCSV = () => {
    const headers = [
      'Order ID',
      'Date & Time',
      'Customer Name',
      'Phone Number',
      'Delivery City',
      'Delivery State',
      'Items Purchased',
      'Total Amount (₹)',
      'Payment Method',
      'Order Status',
    ];

    const orderRows = orders.map((o) => {
      const itemsSummary = (o.items || [])
        .map((it) => `${it.product?.name || 'Item'} (x${it.quantity || 1})`)
        .join('; ');

      return [
        o.id,
        o.date,
        o.customer?.fullName || 'Guest Buyer',
        o.customer?.phone || '',
        o.customer?.city || '',
        o.customer?.state || '',
        itemsSummary,
        o.total || 0,
        (o.customer?.paymentMethod || 'Online').toUpperCase(),
        o.status,
      ];
    });

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers, ...orderRows].map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `djn_store_sales_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // SVG Chart Geometry
  const chartHeight = 200;
  const chartWidth = 760;
  const padLeft = 60;
  const padRight = 30;
  const padTop = 25;
  const padBottom = 35;

  const innerW = chartWidth - padLeft - padRight;
  const innerH = chartHeight - padTop - padBottom;

  const maxRevenue = Math.max(...stats.trajectoryPoints.map((d) => d.revenue), 1000) * 1.18;

  const points = stats.trajectoryPoints.map((pt, i) => {
    const x = padLeft + (i / Math.max(1, stats.trajectoryPoints.length - 1)) * innerW;
    const y = padTop + innerH - (pt.revenue / maxRevenue) * innerH;
    return { ...pt, x, y };
  });

  const linePath = points.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cp1x = prev.x + (pt.x - prev.x) / 2;
    const cp1y = prev.y;
    const cp2x = prev.x + (pt.x - prev.x) / 2;
    const cp2y = pt.y;
    return `${acc} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath = `${linePath} L ${points[points.length - 1]?.x || 0} ${padTop + innerH} L ${points[0]?.x || 0} ${padTop + innerH} Z`;

  return (
    <div className="space-y-3.5 sm:space-y-5 animate-in fade-in duration-200">
      
      {/* 1. COMPACT STORE OWNER TOP BAR */}
      <div className="px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white shadow-md flex items-center justify-between gap-3">
        <h2 className="text-sm sm:text-lg font-bold tracking-tight">
          Store Overview
        </h2>

        <button
          onClick={handleExportOwnerCSV}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs shadow-xs transition-all cursor-pointer shrink-0"
          title="Download customer orders spreadsheet"
        >
          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
          <span className="sm:hidden">CSV</span>
          <span className="hidden sm:inline">Export CSV</span>
        </button>
      </div>

      {/* 2. PENDING PACKING ACTION BANNER */}
      {stats.confirmedOrders.length > 0 && (
        <div className="p-3 sm:p-3.5 rounded-2xl border bg-amber-50/90 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-amber-500 text-white shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white truncate">
                {stats.confirmedOrders.length} Order{stats.confirmedOrders.length > 1 ? 's' : ''} to Pack (₹{stats.pendingPackingRevenue.toLocaleString('en-IN')})
              </h3>
            </div>
          </div>

          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('orders')}
              className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shrink-0 cursor-pointer flex items-center gap-1"
            >
              <span>Pack</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* 3. CORE STORE NUMBERS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        
        {/* Metric 1: Total Sales */}
        <div className="p-3 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-2xs">
          <div className="flex items-center justify-between text-gray-500 dark:text-gray-400 mb-1">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">Total Sales</span>
            <IndianRupee className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-lg sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            ₹{stats.totalRevenue.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
            {orders.length} orders
          </p>
        </div>

        {/* Metric 2: Average Order Value */}
        <div className="p-3 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-2xs">
          <div className="flex items-center justify-between text-gray-500 dark:text-gray-400 mb-1">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">Avg Order</span>
            <ShoppingBag className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-lg sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            ₹{stats.averageOrderValue.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
            {stats.totalItemsSold} items sold
          </p>
        </div>

        {/* Metric 3: Stock Value */}
        <div className="p-3 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-2xs">
          <div className="flex items-center justify-between text-gray-500 dark:text-gray-400 mb-1">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">Inventory</span>
            <Package className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="text-lg sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            ₹{stats.totalStockValue.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
            {products.length} products
          </p>
        </div>

        {/* Metric 4: Deliveries */}
        <div className="p-3 sm:p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-2xs">
          <div className="flex items-center justify-between text-gray-500 dark:text-gray-400 mb-1">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">Delivered</span>
            <Truck className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="text-lg sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            {stats.deliverySuccessRate}%
          </div>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
            {stats.deliveredOrders.length} done · {stats.inTransitOrders.length} transit
          </p>
        </div>

      </div>

      {/* 4. SALES GRAPH */}
      <div className="p-3.5 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Sales Trend</span>
            </h3>

            <div className="bg-gray-100 dark:bg-gray-800 p-0.5 rounded-lg flex sm:hidden items-center gap-0.5 text-[11px] font-semibold">
              <button
                onClick={() => setChartView('bar')}
                className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                  chartView === 'bar'
                    ? 'bg-white dark:bg-[#111827] text-blue-600 shadow-2xs font-bold'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Period
              </button>
              <button
                onClick={() => setChartView('area')}
                className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                  chartView === 'area'
                    ? 'bg-white dark:bg-[#111827] text-blue-600 shadow-2xs font-bold'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Cumulative
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Timeframe Ribbon above Graph */}
            <div className="w-full sm:w-auto bg-gray-100 dark:bg-gray-800 p-0.5 rounded-lg grid grid-cols-4 sm:flex items-center gap-0.5 text-[11px] font-bold">
              {[
                { id: '7d', label: '7D' },
                { id: '30d', label: '30D' },
                { id: '90d', label: '90D' },
                { id: 'all', label: 'All' },
              ].map((tf) => (
                <button
                  key={tf.id}
                  onClick={() => setTimeframe(tf.id as any)}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer text-center ${
                    timeframe === tf.id
                      ? 'bg-blue-600 text-white shadow-2xs'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {tf.label}
                </button>
              ))}
            </div>

            <div className="hidden sm:flex bg-gray-100 dark:bg-gray-800 p-0.5 rounded-lg items-center gap-0.5 text-[11px] font-semibold">
              <button
                onClick={() => setChartView('bar')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  chartView === 'bar'
                    ? 'bg-white dark:bg-[#111827] text-blue-600 shadow-2xs font-bold'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Period
              </button>
              <button
                onClick={() => setChartView('area')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  chartView === 'area'
                    ? 'bg-white dark:bg-[#111827] text-blue-600 shadow-2xs font-bold'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Cumulative
              </button>
            </div>
          </div>
        </div>

        {/* SVG Chart */}
        <div
          className="relative w-full overflow-x-auto overscroll-x-contain pt-2 no-scrollbar"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="min-w-[680px]">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto select-none">
              <defs>
                <linearGradient id="ownerRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="ownerBarGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              {[0, 0.33, 0.66, 1].map((ratio, idx) => {
                const y = padTop + innerH - ratio * innerH;
                const valueLabel = Math.round((maxRevenue * ratio) / 1000);
                return (
                  <g key={idx}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={chartWidth - padRight}
                      y2={y}
                      stroke="currentColor"
                      strokeDasharray="4 4"
                      className="text-gray-200 dark:text-gray-800"
                      strokeWidth="1"
                    />
                    <text
                      x={padLeft - 10}
                      y={y + 4}
                      textAnchor="end"
                      className="text-[10px] fill-gray-400 font-mono font-medium"
                    >
                      ₹{valueLabel}k
                    </text>
                  </g>
                );
              })}

              {/* Bar View */}
              {chartView === 'bar' &&
                points.map((pt, i) => {
                  const barW = Math.max(10, Math.min(36, innerW / (points.length * 1.5)));
                  const barH = pt.revenue > 0 ? Math.max(6, padTop + innerH - pt.y) : 3;
                  const barY = padTop + innerH - barH;
                  const isHovered = hoveredPoint === i;
                  return (
                    <rect
                      key={i}
                      x={pt.x - barW / 2}
                      y={barY}
                      width={barW}
                      height={barH}
                      rx={barW > 20 ? 6 : 3}
                      fill={pt.revenue > 0 ? 'url(#ownerBarGrad)' : 'currentColor'}
                      className={`transition-all cursor-pointer ${
                        pt.revenue > 0
                          ? isHovered
                            ? 'brightness-125 filter drop-shadow-md'
                            : 'hover:brightness-110'
                          : 'text-gray-200 dark:text-gray-800 hover:text-blue-400'
                      }`}
                      onMouseEnter={() => setHoveredPoint(i)}
                      onMouseLeave={() => setHoveredPoint(null)}
                      onClick={() => setHoveredPoint(hoveredPoint === i ? null : i)}
                    />
                  );
                })}

              {/* Area View */}
              {chartView === 'area' && <path d={areaPath} fill="url(#ownerRevGrad)" />}
              {chartView === 'area' && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              )}

              {/* Points & Labels */}
              {points.map((pt, i) => {
                const isHovered = hoveredPoint === i;
                const shouldShowCircle = chartView === 'area' || isHovered || pt.revenue > 0;
                return (
                  <g
                    key={i}
                    onMouseEnter={() => setHoveredPoint(i)}
                    onMouseLeave={() => setHoveredPoint(null)}
                    onClick={() => setHoveredPoint(hoveredPoint === i ? null : i)}
                    className="cursor-pointer"
                  >
                    {shouldShowCircle && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isHovered ? 6 : (chartView === 'bar' ? 3.5 : 3)}
                        fill="#FFFFFF"
                        stroke="#2563EB"
                        strokeWidth={isHovered ? 2.5 : 2}
                      />
                    )}
                    {pt.label && (
                      <text
                        x={pt.x}
                        y={padTop + innerH + 20}
                        textAnchor="middle"
                        className={`text-[10px] sm:text-[11px] font-semibold ${
                          isHovered
                            ? 'fill-blue-600 dark:fill-blue-400 font-bold'
                            : 'fill-gray-400 dark:fill-gray-500'
                        }`}
                      >
                        {pt.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Floating Tooltip */}
          {hoveredPoint !== null && points[hoveredPoint] && (
            <div
              className="absolute pointer-events-none z-20 p-2.5 rounded-xl bg-gray-900/95 text-white shadow-xl backdrop-blur-md border border-white/20 text-xs animate-in zoom-in-95 duration-100"
              style={{
                left: `clamp(10px, ${points[hoveredPoint].x - 60}px, calc(100% - 160px))`,
                top: `${Math.max(10, points[hoveredPoint].y - 75)}px`,
              }}
            >
              <div className="font-semibold text-gray-400 text-[10px] uppercase">
                {points[hoveredPoint].date}
              </div>
              <div className="text-sm font-black text-white font-mono mt-0.5">
                ₹{points[hoveredPoint].revenue.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-emerald-400 font-bold">
                {points[hoveredPoint].orders} orders
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 5. BEST SELLERS & CUSTOMER LOCATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-5">
        
        {/* Top Selling Products */}
        <div className="p-3.5 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-2xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-500" />
              Top Selling
            </h3>
            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('products')}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                <span>Catalog</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="space-y-2">
            {stats.topSellers.map((item, idx) => (
              <div
                key={item.id}
                className="p-2.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/60 dark:bg-[#1a2333]/50 flex items-center justify-between gap-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-5 h-5 rounded-md bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold text-[11px] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-lg object-contain bg-white dark:bg-gray-900 p-0.5 border border-gray-200 dark:border-gray-700 shrink-0"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center shrink-0">
                      <Package className="w-4 h-4 text-gray-400" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="font-bold text-xs text-gray-900 dark:text-white truncate">
                      {item.name}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 dark:text-gray-400">
                      <span className="px-1 py-0.2 rounded font-bold uppercase bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                        {item.platform}
                      </span>
                      {(item as any).isRealSale ? (
                        <span>{item.unitsSold} sold</span>
                      ) : (
                        <span>In Stock</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-mono font-bold text-xs text-gray-900 dark:text-white block">
                    ₹{((item as any).isRealSale ? item.totalEarned : item.price).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Locations */}
        <div className="p-3.5 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-2xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-red-500" />
              Top Cities
            </h3>
            <span className="text-[11px] font-semibold text-gray-400">Blue Dart</span>
          </div>

          <div className="space-y-2">
            {stats.topCities.length > 0 ? (
              stats.topCities.map((cityData, idx) => {
                const percentOfTotal =
                  stats.totalRevenue > 0
                    ? Math.round((cityData.total / stats.totalRevenue) * 100)
                    : 100;

                return (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/60 dark:bg-[#1a2333]/50 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-gray-900 dark:text-white truncate">
                        {cityData.city}, {cityData.state}
                      </span>
                      <div className="text-right shrink-0 ml-2">
                        <span className="font-mono text-emerald-600 dark:text-emerald-400">
                          ₹{cityData.total.toLocaleString('en-IN')}
                        </span>
                        <span className="text-gray-400 text-[10px] ml-1">
                          ({cityData.count})
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full transition-all"
                        style={{ width: `${percentOfTotal}%` }}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-6 text-center text-gray-400 text-xs">
                No order locations yet.
              </div>
            )}
          </div>
        </div>

      </div>

      {/* 6. INVENTORY CAPITAL BY CATEGORY */}
      <div className="p-3.5 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-2xs space-y-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-gray-100 dark:border-gray-800">
          <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white flex items-center gap-1.5">
            <Boxes className="w-4 h-4 text-indigo-600" />
            Category Capital
          </h3>
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">
            ₹{stats.totalStockValue.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
          
          <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#1a2333] border border-gray-100 dark:border-gray-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-800 dark:text-white">Games</span>
              <span className="px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-[10px]">
                {stats.games.length}
              </span>
            </div>
            <div className="text-base sm:text-lg font-black text-gray-900 dark:text-white font-mono">
              ₹{stats.gamesVal.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#1a2333] border border-gray-100 dark:border-gray-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-800 dark:text-white">Games Loaded</span>
              <span className="px-1.5 py-0.5 rounded bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 font-bold text-[10px]">
                {stats.gamesLoaded.length}
              </span>
            </div>
            <div className="text-base sm:text-lg font-black text-gray-900 dark:text-white font-mono">
              ₹{stats.gamesLoadedVal.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#1a2333] border border-gray-100 dark:border-gray-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-800 dark:text-white">Consoles</span>
              <span className="px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-[10px]">
                {stats.consoles.length}
              </span>
            </div>
            <div className="text-base sm:text-lg font-black text-gray-900 dark:text-white font-mono">
              ₹{stats.consolesVal.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#1a2333] border border-gray-100 dark:border-gray-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-800 dark:text-white">PS Handheld</span>
              <span className="px-1.5 py-0.5 rounded bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300 font-bold text-[10px]">
                {stats.handhelds.length}
              </span>
            </div>
            <div className="text-base sm:text-lg font-black text-gray-900 dark:text-white font-mono">
              ₹{stats.handheldsVal.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#1a2333] border border-gray-100 dark:border-gray-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-800 dark:text-white">Controllers</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">
                {stats.controllers.length}
              </span>
            </div>
            <div className="text-base sm:text-lg font-black text-gray-900 dark:text-white font-mono">
              ₹{stats.controllersVal.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#1a2333] border border-gray-100 dark:border-gray-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-800 dark:text-white">Accessories</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold text-[10px]">
                {stats.accessories.length}
              </span>
            </div>
            <div className="text-base sm:text-lg font-black text-gray-900 dark:text-white font-mono">
              ₹{stats.accessoriesVal.toLocaleString('en-IN')}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
