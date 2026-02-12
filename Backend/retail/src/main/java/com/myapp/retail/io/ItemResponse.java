package com.myapp.retail.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.sql.Timestamp;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ItemResponse {
    private String itemId;
    private String name;
    private BigDecimal price;
    private String catagoryId;
    private String description;
    private String catagoryName;
    private String imgUrl;
    private Timestamp createDate;
    private Timestamp updateDate;

}
