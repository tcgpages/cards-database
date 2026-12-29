import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "フロストロトム" },
	illustrator: "Hironobu Yoshida",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Basic",
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "フロストシフト" },
			effect: { ja: "自分の番に1回使える。この番の終わりまで、このポケモンのタイプは水タイプになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "あられ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "アイスクラッシュ" },
			damage: "40+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のにげるエネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678112,
				tcgplayer: 607229,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678112 },
		},
	],
	rarity: "Uncommon",
	dexId: [479],
}

export default card
