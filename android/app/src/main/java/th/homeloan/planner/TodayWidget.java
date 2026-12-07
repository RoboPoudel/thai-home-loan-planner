package th.homeloan.planner;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Locale;

/** Home-screen widget: today's household tasks and bills due. The page sends the next 7 days; the widget picks today. */
public class TodayWidget extends AppWidgetProvider {
    private static final int[] LINES = {R.id.td_1, R.id.td_2, R.id.td_3, R.id.td_4, R.id.td_5};

    static void refresh(Context ctx) {
        AppWidgetManager m = AppWidgetManager.getInstance(ctx);
        int[] ids = m.getAppWidgetIds(new ComponentName(ctx, TodayWidget.class));
        if (ids.length > 0) update(ctx, m, ids);
    }

    @Override
    public void onUpdate(Context ctx, AppWidgetManager m, int[] ids) { update(ctx, m, ids); }

    private static void update(Context ctx, AppWidgetManager m, int[] ids) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.widget_today);
        try {
            JSONObject o = LoanWidget.data(ctx);
            JSONObject t = o == null ? null : o.optJSONObject("today");
            String key = String.format(Locale.US, "%tF", java.util.Calendar.getInstance());
            JSONArray items = t == null ? null : t.optJSONObject("days") == null ? null : t.optJSONObject("days").optJSONArray(key);
            if (t != null) v.setTextViewText(R.id.td_title, t.optString("title", "Today"));
            int n = items == null ? 0 : items.length();
            for (int i = 0; i < LINES.length; i++) {
                if (i < n) {
                    v.setViewVisibility(LINES[i], android.view.View.VISIBLE);
                    v.setTextViewText(LINES[i], items.optString(i));
                } else v.setViewVisibility(LINES[i], android.view.View.GONE);
            }
            if (n == 0) {
                v.setViewVisibility(LINES[0], android.view.View.VISIBLE);
                v.setTextViewText(LINES[0], t == null ? "Open the app" : t.optString("empty", "Nothing due today"));
            }
            v.setTextViewText(R.id.td_more, n > LINES.length && t != null ? t.optString("more", "+{n}").replace("{n}", String.valueOf(n - LINES.length)) : "");
        } catch (Exception ignored) { }
        v.setOnClickPendingIntent(R.id.td_root, LoanWidget.open(ctx, "chores", 3));
        for (int id : ids) m.updateAppWidget(id, v);
    }
}
