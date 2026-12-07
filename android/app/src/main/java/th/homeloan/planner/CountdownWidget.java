package th.homeloan.planner;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.widget.RemoteViews;

import org.json.JSONObject;

import java.util.Calendar;

/** Home-screen widget: years, months and days until the loan is paid off. Counts down by itself every day. */
public class CountdownWidget extends AppWidgetProvider {

    static void refresh(Context ctx) {
        AppWidgetManager m = AppWidgetManager.getInstance(ctx);
        int[] ids = m.getAppWidgetIds(new ComponentName(ctx, CountdownWidget.class));
        if (ids.length > 0) update(ctx, m, ids);
    }

    @Override
    public void onUpdate(Context ctx, AppWidgetManager m, int[] ids) { update(ctx, m, ids); }

    static int[] ymd(Calendar from, Calendar to) {
        Calendar a = (Calendar) from.clone();
        int y = 0, mo = 0;
        while (true) { Calendar n = (Calendar) a.clone(); n.add(Calendar.YEAR, 1); if (n.after(to)) break; a = n; y++; }
        while (true) { Calendar n = (Calendar) a.clone(); n.add(Calendar.MONTH, 1); if (n.after(to)) break; a = n; mo++; }
        int d = (int) Math.round((to.getTimeInMillis() - a.getTimeInMillis()) / 86400000.0);
        return new int[]{y, mo, d};
    }

    private static void update(Context ctx, AppWidgetManager m, int[] ids) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.widget_countdown);
        try {
            JSONObject o = LoanWidget.data(ctx);
            JSONObject c = o == null ? null : o.optJSONObject("cd");
            if (c != null) {
                v.setTextViewText(R.id.cd_lbl, c.optString("lbl", "Debt-free in"));
                String iso = c.optString("end", "");
                Calendar today = Calendar.getInstance();
                today.set(Calendar.HOUR_OF_DAY, 12); today.set(Calendar.MINUTE, 0); today.set(Calendar.SECOND, 0); today.set(Calendar.MILLISECOND, 0);
                if (iso.length() == 10) {
                    Calendar end = Calendar.getInstance();
                    end.set(Integer.parseInt(iso.substring(0, 4)), Integer.parseInt(iso.substring(5, 7)) - 1, Integer.parseInt(iso.substring(8, 10)), 12, 0, 0);
                    end.set(Calendar.MILLISECOND, 0);
                    if (!end.after(today)) {
                        v.setTextViewText(R.id.cd_num, c.optString("done", "Debt-free!"));
                        v.setTextViewText(R.id.cd_ymd, "");
                    } else {
                        int[] r = ymd(today, end);
                        v.setTextViewText(R.id.cd_num, String.valueOf(r[0] * 12 + r[1]));
                        v.setTextViewText(R.id.cd_ymd, c.optString("ymd", "{y} y · {m} m · {d} d")
                                .replace("{y}", String.valueOf(r[0])).replace("{m}", String.valueOf(r[1])).replace("{d}", String.valueOf(r[2])));
                    }
                }
                v.setTextViewText(R.id.cd_unit, c.optString("unit", "months to go"));
                v.setTextViewText(R.id.cd_on, c.optString("on", ""));
                v.setProgressBar(R.id.cd_bar, 1000, (int) Math.round(c.optDouble("pct", 0) * 1000), false);
            }
        } catch (Exception ignored) { }
        v.setOnClickPendingIntent(R.id.cd_root, LoanWidget.open(ctx, "countdown", 2));
        for (int id : ids) m.updateAppWidget(id, v);
    }
}
