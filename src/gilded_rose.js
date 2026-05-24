class Item {
  constructor(name, sellIn, quality){
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

class Shop {
  constructor(items=[]){
    this.items = items;
  }
  updateQuality() {
    for (var i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      const isSulfuras = item.name === 'Sulfuras, Hand of Ragnaros';
      const isAgedBrie = item.name === 'Aged Brie';
      const isBackstage = item.name === 'Backstage passes to a TAFKAL80ETC concert';
      const isConjured = item.name.startsWith('Conjured');

      if (isSulfuras) continue;

      if (isConjured) {
        item.quality = Math.max(0, item.quality - 2);
        item.sellIn -= 1;
        if (item.sellIn < 0) item.quality = Math.max(0, item.quality - 2);
        continue;
      }

      if (isAgedBrie || isBackstage) {
        if (item.quality < 50) item.quality += 1;
        if (isBackstage && item.sellIn < 11 && item.quality < 50) item.quality += 1;
        if (isBackstage && item.sellIn < 6  && item.quality < 50) item.quality += 1;
      } else {
        if (item.quality > 0) item.quality -= 1;
      }

      item.sellIn -= 1;

      if (item.sellIn < 0) {
        if (isAgedBrie  && item.quality < 50) item.quality += 1;
        if (isBackstage) item.quality = 0;
        if (!isAgedBrie && !isBackstage && item.quality > 0) item.quality -= 1;
      }
    }

    return this.items;
  }
}
module.exports = { Item, Shop }