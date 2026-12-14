insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('samuel-marwakal','Samuel Marwakal',null,null,'1,92 m','Middleweight',null,false,3,1,null,null,null,'{}','Bilan communiqué. Joueur confirmé de la scène 1v1.',0);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('kieran','Kieran',null,null,'1,88 m','Middleweight',null,false,1,0,null,null,null,'{}','Bilan communiqué, invaincu. Remplace Prince au main event.',1);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('kenny-brown','Kenny Brown','Downtown',1,'1,88 m','Middleweight',null,false,null,null,null,null,null,'{}','Présent lors de TBL 01.',2);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('bryan-pamba','Bryan Pamba','Chef B',3,'1,86 m','Middleweight',null,false,null,null,null,null,null,'{}','Expérience du basketball professionnel en Pro B et Pro A. Premier match 1v1 annoncé.',3);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('aurelien','Aurélien','Escanor',null,'2,00 m','Heavyweight',null,false,null,null,null,null,null,'{}',null,4);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('tiegbe-bamba','Tiegbe Bamba','Bvmbino',3,'1,99 m','Heavyweight',null,false,null,null,null,null,null,'{}',null,5);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('adama','Adama','Aladamantium',23,'1,80 m','Lightweight',null,false,null,null,null,null,null,'{}','Rivalité annoncée pour TBL 02.',6);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('leian','Leïan','Monkey',10,'1,80 m','Lightweight',null,false,null,null,null,null,null,'{}','Rivalité annoncée pour TBL 02.',7);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('yanis','Yanis','Gnagne',27,'1,83 m','Lightweight',null,false,null,null,null,null,null,'{}','Première participation à TBL annoncée.',8);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('curtis','Curtis','Bouncycurt',0,'1,83 m','Lightweight',null,false,null,null,'TapeUp',2,1,'{}','Première participation à TBL annoncée.',9);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('dani','Dani','Humble',5,'1,90 m','Middleweight',null,false,null,null,null,null,null,'{}',null,10);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('matthias','Matthias','MD',45,'1,92 m','Middleweight',null,false,null,null,null,null,null,'{}',null,11);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('desmo','Desmo','Desmo_93',93,'1,93 m','Heavyweight',null,false,null,null,'TapeUp',2,0,'{}',null,12);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('chris','Chris','Chrisgotbounce',13,'1,93 m','Heavyweight',null,false,null,null,null,null,null,'{}',null,13);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('sebastien','Sébastien','Roda',0,'1,80 m','Lightweight',null,false,null,null,null,null,null,'{}','Match de qualification (tryout).',14);
insert into public.players (slug,name,nickname,number,height,division,photo,champion,wins,losses,other_source,other_wins,other_losses,videos,note,sort) values ('imran','Imran','IMS',3,'1,80 m','Lightweight',null,false,null,null,null,null,null,'{}','Match de qualification (tryout).',15);
insert into public.events (slug,name,subtitle,status,date_label,time,city,venue,access,image,sort) values ('tbl-02-the-throne','TBL 02','The Throne','À venir','Samedi 19 décembre 2026','18 h 00','Orléans','Gymnase Victor Fouillade (nom et adresse à confirmer)','Gratuit, sur réservation en ligne','/img/posters/tbl02-groupe.webp',0);
insert into public.events (slug,name,subtitle,status,date_label,time,city,venue,access,image,sort) values ('tbl-01','TBL 01',null,'Passé','Date à confirmer',null,null,null,null,'/img/tbl01-cover.webp',1);
insert into public.matches (event_slug,game,label,division,title,tryout,player_a,player_b,poster,poster_alt) values ('tbl-02-the-throne',8,'Main event · Titre Middleweight','Middleweight',true,false,'samuel-marwakal','kieran','/img/posters/samuel-keran.webp','Affiche du match Samuel contre Kieran');
insert into public.matches (event_slug,game,label,division,title,tryout,player_a,player_b,poster,poster_alt) values ('tbl-02-the-throne',7,'Middleweight','Middleweight',false,false,'kenny-brown','bryan-pamba','/img/posters/kenny-bryan.webp','Affiche du match Kenny contre Bryan');
insert into public.matches (event_slug,game,label,division,title,tryout,player_a,player_b,poster,poster_alt) values ('tbl-02-the-throne',6,'Heavyweight','Heavyweight',false,false,'aurelien','tiegbe-bamba','/img/posters/tiegbe-aurelien.webp','Affiche du match Tiegbe contre Aurélien');
insert into public.matches (event_slug,game,label,division,title,tryout,player_a,player_b,poster,poster_alt) values ('tbl-02-the-throne',5,'Lightweight','Lightweight',false,false,'adama','leian','/img/posters/adama-leian.webp','Affiche du match Adama contre Leïan');
insert into public.matches (event_slug,game,label,division,title,tryout,player_a,player_b,poster,poster_alt) values ('tbl-02-the-throne',4,'Lightweight','Lightweight',false,false,'curtis','yanis','/img/posters/curtis-yanis.webp','Affiche du match Curtis contre Yanis');
insert into public.matches (event_slug,game,label,division,title,tryout,player_a,player_b,poster,poster_alt) values ('tbl-02-the-throne',3,'Middleweight','Middleweight',false,false,'dani','matthias','/img/posters/dani-matthias.webp','Affiche du match Dani contre Matthias');
insert into public.matches (event_slug,game,label,division,title,tryout,player_a,player_b,poster,poster_alt) values ('tbl-02-the-throne',2,'Tryout Heavyweight','Heavyweight',false,true,'desmo','chris','/img/posters/desmo-chris.webp','Affiche du match Desmo contre Chris');
insert into public.matches (event_slug,game,label,division,title,tryout,player_a,player_b,poster,poster_alt) values ('tbl-02-the-throne',1,'Tryout Lightweight','Lightweight',false,true,'sebastien','imran','/img/posters/imran-sebastien.webp','Affiche du match Sébastien contre Imran');



-- Mise à jour classement TBL (saison 2026), prénoms, bilans, Top Hoops et photos
update public.players set name='Samuel' where slug='samuel-marwakal';
update public.players set name='Keran' where slug='kieran';
update public.players set name='Kenny' where slug='kenny-brown';
update public.players set name='Bryan' where slug='bryan-pamba';
update public.players set name='Tiegbe' where slug='tiegbe-bamba';
update public.matches set poster_alt = replace(poster_alt,'Kieran','Keran');
update public.matches set player_a='curtis', player_b='yanis' where game=4 and event_slug='tbl-02-the-throne';
update public.players set wins=3, losses=1, photo='/img/players/samuel-marwakal.webp' where slug='samuel-marwakal';
update public.players set wins=1, losses=0, photo='/img/players/kieran.webp' where slug='kieran';
update public.players set wins=1, losses=1, photo='/img/players/kenny-brown.webp' where slug='kenny-brown';
update public.players set wins=0, losses=1, photo='/img/players/tiegbe-bamba.webp' where slug='tiegbe-bamba';
update public.players set wins=0, losses=1, photo='/img/players/chris.webp' where slug='chris';
update public.players set wins=0, losses=0, other_source='Top Hoops', other_wins=2, other_losses=0, photo='/img/players/adama.webp' where slug='adama';
update public.players set wins=1, losses=1, photo='/img/players/leian.webp' where slug='leian';
update public.players set wins=0, losses=0, photo='/img/players/bryan-pamba.webp' where slug='bryan-pamba';
update public.players set wins=0, losses=0, photo='/img/players/yanis.webp' where slug='yanis';
update public.players set wins=0, losses=0, other_source='Top Hoops', other_wins=2, other_losses=1, photo='/img/players/curtis.webp' where slug='curtis';
update public.players set wins=0, losses=0, photo='/img/players/imran.webp' where slug='imran';
update public.players set wins=0, losses=0, other_source='Top Hoops', other_wins=4, other_losses=0, photo='/img/players/desmo.webp' where slug='desmo';
update public.players set wins=0, losses=0, photo='/img/players/dani.webp' where slug='dani';
update public.players set wins=0, losses=0, photo='/img/players/matthias.webp' where slug='matthias';
update public.players set wins=0, losses=1, other_source='Top Hoops', other_wins=0, other_losses=1, photo='/img/players/aurelien.webp' where slug='aurelien';
update public.players set wins=1, losses=0, other_source=null, other_wins=null, other_losses=null, photo='/img/players/sebastien.webp' where slug='sebastien';
delete from public.rankings;
insert into public.rankings (division,player_slug,position,wins,losses,champion) values ('Middleweight','samuel-marwakal',1,3,1,true),('Middleweight','kieran',2,1,0,false),('Middleweight','kenny-brown',3,1,1,false),('Lightweight','adama',4,1,0,false),('Lightweight','sebastien',5,1,0,false),('Lightweight','leian',6,1,1,false),('Middleweight','bryan-pamba',7,0,0,false),('Lightweight','yanis',8,0,0,false),('Lightweight','curtis',9,0,0,false),('Lightweight','imran',10,0,0,false),('Heavyweight','desmo',11,0,0,false),('Middleweight','dani',12,0,0,false),('Middleweight','matthias',13,0,0,false),('Heavyweight','tiegbe-bamba',14,0,1,false),('Heavyweight','chris',15,0,1,false),('Heavyweight','aurelien',16,0,1,false);

insert into public.admin_users (email) values ('theballinleague1v1@gmail.com') on conflict do nothing;

update public.players set wins=2, losses=0, other_source='Top Hoops', other_wins=1, other_losses=2 where slug='samuel-marwakal';
update public.events set date_label='4 juillet 2026' where slug='tbl-01';
