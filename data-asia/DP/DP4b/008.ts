import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "イルミーゼ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "あまい かおりで バルビートを ゆうどうして よぞらに ひかりの サインを えがく。" },
	stage: "Basic",
	level: 29,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "かおりでみちびく" },
			effect: {
				ja: "自分の番に1回使える。コインを1回投げオモテなら、自分の山札の草の「たねポケモン」を1枚、自分のベンチに出す。その後、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ほたるのかおり" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手がポケボディーを持っているなら、相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698598,
				tcgplayer: 606841,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698598,
				tcgplayer: 606841,
			},
		},
	],
	rarity: "Common",
	dexId: [314],
}

export default card
