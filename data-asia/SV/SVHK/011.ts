import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHK"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "大地之容器",
		th: "ภาชนะแห่งผืนปฐพี",
		id: "Wadah Daratan"
	},

	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",

	effect: {
		'zh-tw': "這張卡必須將自己的1張手牌丟棄才可使用。 從自己的牌庫選擇最多2張基本能量卡，在給對手看過後加入手牌。並且重洗牌庫。",
		th: "การ์ดนี้ ถ้าไม่ทิ้งการ์ดบนมือฝ่ายเรา 1 ใบที่ตำแหน่งทิ้งการ์ดจะใช้ไม่ได้ เลือกการ์ดพลังงานพื้นฐานได้สูงสุด 2 ใบจากสำรับการ์ดฝ่ายเรา ให้ฝ่ายตรงข้ามดู นำขึ้นมือ แล้วสับสำรับการ์ด",
		id: "Kartu ini dapat digunakan jika pemain membuang 1 lembar Kartu Pegangan sendiri ke Trash. Pilih paling banyak 2 lembar Energi Dasar dari Deck sendiri, perlihatkan ke lawan, lalu tambahkan ke Kartu Pegangan. Kemudian, kocok Deck."
	},

	trainerType: "Item",
	regulationMark: "G"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "スナノケガワ" },
	illustrator: "DOM",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "捕獲例は ゼロ。 データ不足。 ある 探検記に 記された 生物と 特徴が 一致する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じばさくれつ" },
			damage: "20+",
			cost: ["Fighting"],
			effect: { ja: "自分の場にエネルギーが3個以上あるなら、70ダメージ追加。このワザのダメージは弱点を計算しない。" },
		},
		{
			name: { ja: "パワージェム" },
			damage: 60,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752262,
				tcgplayer: 588706,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [989],
}

export const localized = { ja }
export default card