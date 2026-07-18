insert into public.apartments (
  id, code, title, type, city, district, address, price_vnd, area_m2,
  lease_term_months, status, images, main_image, views, is_mine,
  is_manual, is_sublease, description, latitude, longitude, created_at
)
select
  format('00000000-0000-0000-0000-%s', lpad(i::text, 12, '0'))::uuid as id,
  case i when 1 then '#394' when 2 then '#812' when 3 then '#271' else concat('#', 390 + i) end as code,
  case
    when i = 1 then 'Studio Mỹ Khê sáng thoáng'
    when i = 2 then 'Căn hộ Mỹ An gần biển'
    when i = 3 then 'Studio Nguyễn Văn Thoại'
    else concat(
      case when i % 5 = 0 then 'Nhà' when i % 3 = 0 then 'Căn hộ' else 'Studio' end,
      ' ', district_name, ' ', i
    )
  end as title,
  case when i % 5 = 0 then 'Nhà' when i % 3 = 0 then 'Căn hộ' else 'Studio' end as type,
  'Đà Nẵng' as city,
  district_name as district,
  concat(12 + i, ' đường An Thượng ', i) as address,
  case when i = 1 then 5500000 when i = 2 then 7800000 when i = 3 then 6200000 else 4200000 + i * 650000 end as price_vnd,
  case when i = 1 then 32 when i = 2 then 45 when i = 3 then 35 else 26 + i * 3 end as area_m2,
  (array[1, 3, 6, 12])[1 + (i % 4)] as lease_term_months,
  case
    when i in (1,2,3,5,6,9,10,13,15,17,18,19,23) then 'published'
    when i in (4,8,12,16,20,24) then 'draft'
    when i in (7,14,21) then 'rented'
    else 'archived'
  end as status,
  array['/images/apartment-studio.png'] as images,
  '/images/apartment-studio.png' as main_image,
  case when i = 1 then 394 when i = 2 then 812 when i = 3 then 271 else 80 + i * 37 end as views,
  i % 2 = 0 as is_mine,
  i % 3 <> 0 as is_manual,
  i % 5 = 0 as is_sublease,
  case
    when i = 1 then 'Studio sáng, gần biển Mỹ Khê, ban công thoáng và đầy đủ nội thất.'
    when i = 2 then 'Căn hộ riêng tư, bếp tách khu, phù hợp làm việc từ xa.'
    when i = 3 then 'Phòng mới, cửa sổ lớn, có máy giặt riêng và thang máy.'
    else concat('Tin căn hộ tại ', district_name, ', đầy đủ nội thất, phù hợp thuê ngắn và dài hạn.')
  end as description,
  base_lat + ((i % 10) * 0.0004) as latitude,
  base_lng + (((i / 10) % 10) * 0.0004) as longitude,
  ('2026-06-30T08:00:00Z'::timestamptz - (i || ' days')::interval) as created_at
from (
  select
    i,
    (array['Ngũ Hành Sơn', 'Sơn Trà', 'Hải Châu', 'Thanh Khê', 'Liên Chiểu', 'Cẩm Lệ'])[1 + ((i - 1) % 6)] as district_name,
    case (array['Ngũ Hành Sơn', 'Sơn Trà', 'Hải Châu', 'Thanh Khê', 'Liên Chiểu', 'Cẩm Lệ'])[1 + ((i - 1) % 6)]
      when 'Hải Châu' then 16.0678
      when 'Sơn Trà' then 16.1065
      when 'Ngũ Hành Sơn' then 16.0036
      when 'Thanh Khê' then 16.0718
      when 'Liên Chiểu' then 16.0740
      when 'Cẩm Lệ' then 16.0154
      else 16.047079
    end as base_lat,
    case (array['Ngũ Hành Sơn', 'Sơn Trà', 'Hải Châu', 'Thanh Khê', 'Liên Chiểu', 'Cẩm Lệ'])[1 + ((i - 1) % 6)]
      when 'Hải Châu' then 108.2208
      when 'Sơn Trà' then 108.2524
      when 'Ngũ Hành Sơn' then 108.2634
      when 'Thanh Khê' then 108.1907
      when 'Liên Chiểu' then 108.1500
      when 'Cẩm Lệ' then 108.1896
      else 108.206230
    end as base_lng
  from generate_series(1, 24) as generated(i)
) seeded
on conflict (id) do update set
  code = excluded.code,
  title = excluded.title,
  type = excluded.type,
  city = excluded.city,
  district = excluded.district,
  address = excluded.address,
  price_vnd = excluded.price_vnd,
  area_m2 = excluded.area_m2,
  lease_term_months = excluded.lease_term_months,
  status = excluded.status,
  images = excluded.images,
  main_image = excluded.main_image,
  views = excluded.views,
  is_mine = excluded.is_mine,
  is_manual = excluded.is_manual,
  is_sublease = excluded.is_sublease,
  description = excluded.description,
  latitude = excluded.latitude,
  longitude = excluded.longitude,
  created_at = excluded.created_at;
