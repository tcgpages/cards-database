import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "大師球",
		th: "มาสเตอร์บอล",
		id: "Bola Master"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		'zh-tw': "從自己的牌庫選擇1張寶可夢卡，在給對手看過後加入手牌。並且重洗牌庫。",
		th: "เลือกการ์ดโปเกมอน 1 ใบจากสำรับการ์ดฝ่ายเรา ให้ฝ่ายตรงข้ามดู นำขึ้นมือ แล้วสับสำรับการ์ด",
		id: "Pilih 1 lembar Pokémon dari Deck sendiri, perlihatkan ke lawan, lalu tambahkan ke Kartu Pegangan. Kemudian, kocok Deck."
	},

	trainerType: "Item",
	regulationMark: "H"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ビッパ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "いつも 大木や 石を かじって  丈夫な 前歯を 削っている。  水辺に 巣を 作り 暮らす。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "へっちゃらがお" },
			effect: { ja: "このポケモンは、ベンチにいるかぎり、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ひっさつまえば" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 752333 },
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [399],
}

export const localized = { ja }
export default card