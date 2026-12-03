package th.homeloan.planner.wear;

import com.google.android.gms.wearable.DataEvent;
import com.google.android.gms.wearable.DataEventBuffer;
import com.google.android.gms.wearable.DataMapItem;
import com.google.android.gms.wearable.WearableListenerService;

/** Receives the numbers the phone app publishes at /homeloan. */
public class DataSync extends WearableListenerService {
    @Override
    public void onDataChanged(DataEventBuffer events) {
        for (DataEvent ev : events) {
            if (ev.getType() == DataEvent.TYPE_CHANGED && "/homeloan".equals(ev.getDataItem().getUri().getPath())) {
                String json = DataMapItem.fromDataItem(ev.getDataItem()).getDataMap().getString("json");
                if (json != null) Store.save(this, json);
            }
        }
    }
}
