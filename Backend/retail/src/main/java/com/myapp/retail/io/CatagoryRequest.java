package com.myapp.retail.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
public class CatagoryRequest {
    private String name;
    private String description;
    private String bgColor;
}
