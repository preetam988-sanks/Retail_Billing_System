package com.myapp.retail.service.implementation;

import com.myapp.retail.entity.CatagoryEntity;
import com.myapp.retail.entity.ItemEntity;
import com.myapp.retail.io.ItemRequest;
import com.myapp.retail.io.ItemResponse;
import com.myapp.retail.repo.CatagoryRepo;
import com.myapp.retail.repo.ItemRepo;
import com.myapp.retail.service.FileUploadService;
import com.myapp.retail.service.ItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ItemServiceImpl implements ItemService {
    private final FileUploadService uploadService;
    private final CatagoryRepo catagoryRepo;
    private final ItemRepo itemRepo;
    @Override
    public ItemResponse add(ItemRequest request, MultipartFile file) {
        String ImgUrl=null;
        try{
             ImgUrl=uploadService.uploadFile(file);
        }
        catch(Exception e){
            e.printStackTrace();
        }
       ItemEntity newItem=converToEntity(request);
       CatagoryEntity existingCatagory=catagoryRepo.findByCatagoryId(request.getCatagoryId())
                .orElseThrow(()->new RuntimeException("Category Not Found: "+request.getCatagoryId()));
       newItem.setCatagory(existingCatagory);
       newItem.setImgUrl(ImgUrl);
       newItem=itemRepo.save(newItem);
       return convertToResponse(newItem);
    }

    private ItemResponse convertToResponse(ItemEntity newItem) {
       return ItemResponse.builder()
                .itemId(newItem.getItemId())
                .name(newItem.getItemName())
                .description(newItem.getDescription())
                .price(newItem.getItemPrice())
                .imgUrl(newItem.getImgUrl())
                .catagoryName(newItem.getCatagory().getName())
                .catagoryId(newItem.getCatagory().getCatagoryId())
                .createDate(newItem.getCreatedAt())
                .updateDate(newItem.getUpdatedAt())
                .build();
    }

    private ItemEntity converToEntity(ItemRequest request) {
       return ItemEntity.builder()
                .itemId(UUID.randomUUID().toString())
                .itemName(request.getName())
                .description(request.getDescription())
                .itemPrice(request.getPrice())
                .build();
    }

    @Override
    public List<ItemResponse> fetchItems() {
         return itemRepo.findAll()
                  .stream()
                  .map(this::convertToResponse)
                  .collect(Collectors.toList());
      }

    @Override
    public void deleteItem(String itemId) {
       ItemEntity existingEntity= itemRepo.findByItemId(itemId).orElseThrow(()->new RuntimeException("Item Not Found!"));
       boolean isFileDeleted=uploadService.deleteFile(existingEntity.getImgUrl());
       if(isFileDeleted){
           itemRepo.delete(existingEntity);
       }
       else{
           throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"Unable to delete the image");
       }


    }
}
