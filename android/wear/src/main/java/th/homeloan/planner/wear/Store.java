package th.homeloan.planner.wear;

import android.content.ComponentName;
import android.content.Context;

import androidx.wear.watchface.complications.datasource.ComplicationDataSourceUpdateRequester;

import org.json.JSONObject;

import java.util.Calendar;
import java.util.Locale;

/** Keeps the last numbers the phone sent, and works out "in N days" fresh each time. */
final class Store {
    private Store() { }

    static void save(Context ctx, String json) {
        ctx.getSharedPreferences("watch", Context.MODE_PRIVATE).edit()
                .putString("data", json).putLong("at", System.currentTimeMillis()).apply();
        ComplicationDataSourceUpdateRequester.create(ctx, new ComponentName(ctx, LoanComplication.class)).requestUpdateAll();
    }

    static JSONObject load(Context ctx) {
        try {
            String s = ctx.getSharedPreferences("watch", Context.MODE_PRIVATE).getString("data", null);
            return s == null ? null : new JSONObject(s);
        } catch (Exception e) { return null; }
    }

    static long savedAt(Context ctx) { return ctx.getSharedPreferences("watch", Context.MODE_PRIVATE).getLong("at", 0); }

    /** Days until the next due date, rolling monthly payments forward. -1 if unknown. */
    static long daysLeft(JSONObject o) {
        String iso = o.optString("nextISO", "");
        if (iso.length() != 10) return -1;
        try {
            Calendar due = Calendar.getInstance();
            due.set(Integer.parseInt(iso.substring(0, 4)), Integer.parseInt(iso.substring(5, 7)) - 1, Integer.parseInt(iso.substring(8, 10)), 0, 0, 0);
            Calendar today = Calendar.getInstance();
            today.set(Calendar.HOUR_OF_DAY, 0); today.set(Calendar.MINUTE, 0); today.set(Calendar.SECOND, 0);
            int guard = 0;
            while (due.before(today) && guard++ < 600) due.add(Calendar.MONTH, 1);
            return Math.max(0, Math.round((due.getTimeInMillis() - today.getTimeInMillis()) / 86400000.0));
        } catch (Exception e) { return -1; }
    }

    static String daysText(JSONObject o) {
        long n = daysLeft(o);
        if (n < 0) return o.optString("days", "");
        return n == 0 ? o.optString("todayTxt", "Today") : o.optString("inTpl", "in {n} days").replace("{n}", String.valueOf(n));
    }

    static String shortAmount(double v) {
        if (v >= 1_000_000) return String.format(Locale.US, "%.1fM", v / 1_000_000);
        if (v >= 10_000) return String.format(Locale.US, "%.0fk", v / 1000);
        if (v >= 1000) return String.format(Locale.US, "%.1fk", v / 1000);
        return String.format(Locale.US, "%.0f", v);
    }
}
