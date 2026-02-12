package com.myapp.retail.io;

import lombok.Builder;
import lombok.Data;

import java.sql.Timestamp;
@Data
@Builder
public class CatagoryResponse {
    private String catagoryId;
    private String name;
    private String description;
    private String bgColor;
    private String imgUrl;
    private int items;
    private Timestamp createdAt;
    private Timestamp updatedAt;
}
