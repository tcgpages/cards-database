import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "バルビート" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "よるになると おしりを ひからせ なかまと かいわする。イルミーゼの だす あまい かおりが だいすき。" },
	stage: "Basic",
	level: 34,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ひかりでみちびく" },
			effect: {
				ja: "自分の場に「イルミーゼ」がいるなら、自分の番に1回使える。自分のトラッシュの「サポーター」を1枚、相手プレイヤーに見せてから、自分の山札の上にもどす。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ほたるのひかり" },
			damage: 20,
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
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
				cardmarket: 698667,
				tcgplayer: 606807,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698667,
				tcgplayer: 606807,
			},
		},
	],
	rarity: "Common",
	dexId: [313],
}

export default card
