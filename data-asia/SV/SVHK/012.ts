import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHK"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "巢穴球",
		th: "เนสต์บอล",
		id: "Bola Nest [Item]"
	},

	illustrator: "Toyste Beach",
	category: "Trainer",

	effect: {
		'zh-tw': "從自己的牌庫選擇1張【基礎】寶可夢卡，放置於備戰區。並且重洗牌庫。",
		th: "เลือกการ์ดโปเกมอน[พื้นฐาน] 1 ใบจากสำรับการ์ดฝ่ายเรา วางบนเบนช์ แล้วสับสำรับการ์ด",
		id: "Pilih 1 lembar Pokémon Basic dari Deck sendiri, lalu masukkan ke Cadangan. Kemudian, kocok Deck."
	},

	trainerType: "Item",
	regulationMark: "G"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "コライドンex" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 230,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ほうふくてっつい" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ追加。" },
		},
		{
			name: { ja: "カイザータックル" },
			damage: 280,
			cost: ["Fire", "Fighting", "Fighting"],
			effect: { ja: "このポケモンにも60ダメージ。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 752263,
				tcgplayer: 588707,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [1007],
}

export const localized = { ja }
export default card