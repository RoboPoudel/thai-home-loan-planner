package th.homeloan.planner.wear;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.format.DateUtils;
import android.view.View;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import androidx.wear.remote.interactions.RemoteActivityHelper;

import org.json.JSONObject;

import java.util.concurrent.Executors;

/** Splash (logo, name, "Developed by Henry Poudel"), then the loan summary with an About section. */
public class MainActivity extends Activity {
    private final SharedPreferences.OnSharedPreferenceChangeListener onChange = (p, k) -> runOnUiThread(this::show);

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        setContentView(R.layout.splash);
        new Handler(Looper.getMainLooper()).postDelayed(() -> {
            if (isFinishing()) return;
            setContentView(R.layout.main);
            String ver = "1.0";
            try { ver = getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception ignored) { }
            ((TextView) findViewById(R.id.ver)).setText(getString(R.string.version, ver));
            findViewById(R.id.email).setOnClickListener(v -> openOnPhone(new Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:hennrywebworm@gmail.com"))));
            findViewById(R.id.wa).setOnClickListener(v -> openOnPhone(new Intent(Intent.ACTION_VIEW, Uri.parse("https://wa.me/66874075116"))));
            show();
            findViewById(R.id.scroll).requestFocus();
        }, 1300);
    }

    private void openOnPhone(Intent i) {
        i.addCategory(Intent.CATEGORY_BROWSABLE);
        try {
            new RemoteActivityHelper(this, Executors.newSingleThreadExecutor()).startRemoteActivity(i, null);
            Toast.makeText(this, R.string.on_phone, Toast.LENGTH_SHORT).show();
        } catch (Exception ignored) { }
    }

    @Override
    protected void onResume() {
        super.onResume();
        getSharedPreferences("watch", MODE_PRIVATE).registerOnSharedPreferenceChangeListener(onChange);
        show();
    }

    @Override
    protected void onPause() {
        getSharedPreferences("watch", MODE_PRIVATE).unregisterOnSharedPreferenceChangeListener(onChange);
        super.onPause();
    }

    private void show() {
        TextView amt = findViewById(R.id.amt);
        if (amt == null) return;
        JSONObject o = Store.load(this);
        TextView name = findViewById(R.id.name), lbl = findViewById(R.id.lbl), next = findViewById(R.id.next),
                paid = findViewById(R.id.paid), bal = findViewById(R.id.bal), bills = findViewById(R.id.bills), upd = findViewById(R.id.upd);
        ProgressBar bar = findViewById(R.id.bar);
        if (o == null) {
            name.setText(R.string.app_name); lbl.setText(R.string.wait); amt.setText(""); next.setText("");
            paid.setText(""); bar.setVisibility(View.GONE); bal.setVisibility(View.GONE); bills.setVisibility(View.GONE); upd.setText("");
            return;
        }
        bar.setVisibility(View.VISIBLE);
        name.setText(o.optString("name"));
        lbl.setText(o.optString("lbl"));
        amt.setText(o.optString("amt"));
        next.setText(o.optString("next") + "  ·  " + Store.daysText(o));
        bar.setProgress((int) Math.round(o.optDouble("paid", 0) * 10));
        paid.setText(o.optString("paidTxt") + "\n" + o.optString("free"));
        String b = o.optString("bal", "");
        bal.setVisibility(b.isEmpty() ? View.GONE : View.VISIBLE);
        bal.setText(o.optString("balLbl") + "\n" + b);
        String bl = o.optString("bills", "");
        bills.setVisibility(bl.isEmpty() ? View.GONE : View.VISIBLE);
        bills.setText(o.optString("billsLbl") + "\n" + bl);
        long at = Store.savedAt(this);
        upd.setText(at > 0 ? DateUtils.getRelativeTimeSpanString(at, System.currentTimeMillis(), DateUtils.MINUTE_IN_MILLIS) : "");
    }
}
