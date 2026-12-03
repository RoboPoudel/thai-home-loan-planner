package th.homeloan.planner.wear;

import android.app.PendingIntent;
import android.content.Intent;

import androidx.wear.watchface.complications.data.ComplicationData;
import androidx.wear.watchface.complications.data.ComplicationType;
import androidx.wear.watchface.complications.data.LongTextComplicationData;
import androidx.wear.watchface.complications.data.PlainComplicationText;
import androidx.wear.watchface.complications.data.RangedValueComplicationData;
import androidx.wear.watchface.complications.data.ShortTextComplicationData;
import androidx.wear.watchface.complications.datasource.ComplicationDataSourceService;
import androidx.wear.watchface.complications.datasource.ComplicationRequest;

import org.json.JSONObject;

/** Watch-face complication: days to the next payment (short), loan paid (ranged) or the full line (long). */
public class LoanComplication extends ComplicationDataSourceService {

    private static PlainComplicationText txt(String s) { return new PlainComplicationText.Builder(s).build(); }

    private ComplicationData build(ComplicationType type, JSONObject o) {
        String days = o == null ? "–" : Store.daysText(o);
        long n = o == null ? -1 : Store.daysLeft(o);
        String shortTxt = n < 0 ? "–" : (n == 0 ? "!" : n + "d");
        double paid = o == null ? 0 : o.optDouble("paid", 0);
        String amt = o == null ? "" : o.optString("amt", "");
        PendingIntent tap = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
        PlainComplicationText desc = txt((o == null ? "" : o.optString("lbl", "Next payment")) + " " + amt + " " + days);
        if (type == ComplicationType.RANGED_VALUE) {
            return new RangedValueComplicationData.Builder((float) paid, 0f, 100f, desc)
                    .setText(txt(Math.round(paid) + "%")).setTapAction(tap).build();
        }
        if (type == ComplicationType.LONG_TEXT) {
            return new LongTextComplicationData.Builder(txt(amt.isEmpty() ? "Home Loan Planner" : amt + " · " + days), desc)
                    .setTitle(txt(o == null ? "Home Loan Planner" : o.optString("lbl", ""))).setTapAction(tap).build();
        }
        return new ShortTextComplicationData.Builder(txt(shortTxt), desc)
                .setTitle(txt("฿")).setTapAction(tap).build();
    }

    @Override
    public void onComplicationRequest(ComplicationRequest request, ComplicationRequestListener listener) {
        try { listener.onComplicationData(build(request.getComplicationType(), Store.load(this))); }
        catch (Exception ignored) { }
    }

    @Override
    public ComplicationData getPreviewData(ComplicationType type) {
        try {
            JSONObject o = new JSONObject("{\"lbl\":\"Next payment\",\"amt\":\"24,341 THB\",\"days\":\"in 12 days\",\"paid\":18}");
            return build(type, o);
        } catch (Exception e) { return null; }
    }
}
