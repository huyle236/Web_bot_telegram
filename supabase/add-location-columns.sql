alter table public.apartments
add column if not exists latitude double precision not null default 16.047079,
add column if not exists longitude double precision not null default 108.206230;

update public.apartments
set
  latitude = case district
    when 'Hải Châu' then 16.0678
    when 'Sơn Trà' then 16.1065
    when 'Ngũ Hành Sơn' then 16.0036
    when 'Thanh Khê' then 16.0718
    when 'Liên Chiểu' then 16.0740
    when 'Cẩm Lệ' then 16.0154
    else 16.047079
  end + ((replace(code, '#', '')::integer % 10) * 0.0004),
  longitude = case district
    when 'Hải Châu' then 108.2208
    when 'Sơn Trà' then 108.2524
    when 'Ngũ Hành Sơn' then 108.2634
    when 'Thanh Khê' then 108.1907
    when 'Liên Chiểu' then 108.1500
    when 'Cẩm Lệ' then 108.1896
    else 108.206230
  end + (((replace(code, '#', '')::integer / 10) % 10) * 0.0004);
