package com.myapp.retail.service.implementation;

import com.myapp.retail.entity.CatagoryEntity;
import com.myapp.retail.io.CatagoryRequest;
import com.myapp.retail.io.CatagoryResponse;
import com.myapp.retail.repo.CatagoryRepo;
import com.myapp.retail.repo.ItemRepo;
import com.myapp.retail.service.CatagoryService;
import com.myapp.retail.service.FileUploadService;
import lombok.RequiredArgsConstructor;
import org.jetbrains.annotations.NotNull;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CatagoryServiceImp implements CatagoryService {
    private final CatagoryRepo catagoryRepo;
    private final FileUploadService fileUploadService;
    private final ItemRepo itemRepo;
    @Override
    public CatagoryResponse add(CatagoryRequest request, MultipartFile file) throws IOException {
        String imgUrl=fileUploadService.uploadFile(file);
        CatagoryEntity newCatagory=convertToEntity(request);
        newCatagory.setImgUrl(imgUrl);
        newCatagory=catagoryRepo.save(newCatagory);
        return convertToResponse(newCatagory);

    }

    @Override
    public List<CatagoryResponse> read() {
       return catagoryRepo.findAll()
        .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    @Override
    public void delete(String catagoryId) {
       CatagoryEntity existingCatagory= catagoryRepo.findByCatagoryId(catagoryId).orElseThrow(()->new RuntimeException("Catagory not found "+catagoryId));
      fileUploadService.deleteFile(existingCatagory.getImgUrl());
       catagoryRepo.delete(existingCatagory);
    }

    private CatagoryResponse convertToResponse(@NotNull CatagoryEntity newCatagory) {
        Integer ItemCount=itemRepo.countByCatagoryId(newCatagory.getId());
       return  CatagoryResponse.builder()
                .catagoryId(newCatagory.getCatagoryId())
                .name(newCatagory.getName())
                .description(newCatagory.getDescription())
                .bgColor(newCatagory.getBgColor())
                .imgUrl(newCatagory.getImgUrl())
                .createdAt(newCatagory.getCreatedAt())
                .updatedAt(newCatagory.getUpdatedAt())
                .items(ItemCount)
                .build();
    }

    private CatagoryEntity convertToEntity(@NotNull CatagoryRequest request){
        return CatagoryEntity.builder()
                .catagoryId(UUID.randomUUID().toString())
                .name(request.getName())
                .description(request.getDescription())
                .bgColor(request.getBgColor())
                .build();
    }
}
