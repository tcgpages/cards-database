import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ミカルゲ",
		'zh-tw': "花岩怪",
		th: "มิคารูเกะ"
	},

	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: {
		ja: "５００年前に 悪さをしたため 要石の ひび割れに 体を つなぎとめられてしまった。",
		'zh-tw': "因為５００年前作惡多端，導致身體被綁縛在楔石的裂縫裡。",
		th: "เพราะทำความชั่วไว้เมื่อ 500 ปีก่อน จึงถูกจับตัวอัดใส่รอยร้าวในหินค้ำหลัก"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "もうじゃのさけび",
			'zh-tw': "亡者呐喊",
			th: "เสียงตะโกนของผู้สิ้นลม"
		},

		effect: {
			ja: "相手のトラッシュにあるポケモンの枚数ぶんのダメカンを、相手のポケモンに好きなようにのせる。その後、相手のトラッシュにあるポケモンをすべて、相手の山札にもどして切る。",
			'zh-tw': "將與對手棄牌區的寶可夢卡張數相同數量的傷害指示物，以任意方式放置在對手的寶可夢身上。然後，將對手棄牌區的寶可夢卡全部放回對手的牌庫並重洗。",
			th: "วางตัวนับแดเมจตามจำนวนการ์ดโปเกมอนที่อยู่ในตำแหน่งทิ้งการ์ดฝ่ายตรงข้าม บนโปเกมอนฝ่ายตรงข้ามตามชอบ หลังจากนั้น นำโปเกมอนบนตำแหน่งทิ้งการ์ดฝ่ายตรงข้ามทั้งหมดใส่กลับไปในสำรับการ์ดฝ่ายตรงข้ามแล้วสับ"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "おにび",
			'zh-tw': "鬼火",
			th: "ลูกไฟวิญญาณ"
		},

		damage: 20,
		cost: ["Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570414 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [442]
}

export default card