package com.awesomeproject;

import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.widget.Button;
import android.widget.ImageView;

import androidx.activity.EdgeToEdge;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.PickVisualMediaRequest;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

public class ImageUpload extends AppCompatActivity {

    Button button=null;

    ImageView imageView=null;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_image_upload);


        button=findViewById(R.id.button2);
        imageView=findViewById(R.id.img1);

        ActivityResultLauncher<PickVisualMediaRequest> pickMedia= registerForActivityResult(new ActivityResultContracts.PickVisualMedia(), uri->{
            if(uri != null){
                Log.d("PhotoPicker", "Selected URI: " + uri);
            }else{
                Log.d("Photopicker", "No media selected");
            }
        });

    button.setOnClickListener(new View.OnClickListener() {
        @Override
        public void onClick(View v) {


        }
    });



    }

}