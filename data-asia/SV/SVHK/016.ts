import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHK"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "驅勁能量 古代",
		th: "บูสต์เอนเนอร์จี้ โบราณ",
		id: "Pemacu Energi Purba"
	},

	illustrator: "5ban Graphics",
	category: "Trainer",

	effect: {
		'zh-tw': "附有這張卡的「古代」寶可夢的最大HP「+60」，那隻寶可夢不會陷入特殊狀態，並將受到的特殊狀態全部恢復。",
		th: "โปเกมอน [โบราณ] ที่ติดการ์ดนี้อยู่ HP สูงสุดจะถูก [+60] โปเกมอนนั้น จะไม่เป็นสภาวะผิดปกติ และจะหายจากสภาวะผิดปกติทั้งหมดที่ได้รับมา",
		id: "HP maksimal Pokémon Purba yang mengenakan kartu ini bertambah sejumlah 60, Pokémon tersebut tidak akan menjadi Kondisi Khusus, dan jika sedang mengalami Kondisi Khusus, pulihkan semua Kondisi Khusus yang dialami Pokémon tersebut."
	},

	trainerType: "Tool",
	regulationMark: "G"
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
			thirdParty: {
				cardmarket: 752267,
				tcgplayer: 588711,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [399],
}

export const localized = { ja }
export default card