import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "エンテイ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "エンテイが ほえると 世界の どこかの 火山が 噴火すると 言われている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ダブル" },
			effect: { ja: "このポケモンは、「ポケモンのどうぐ」を2枚までつけられる。" },
		},
	],

	attacks: [
		{
			name: { ja: "フレイムバリア" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "ヒートタックル" },
			damage: 130,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563527,
				tcgplayer: 603917,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563527,
				tcgplayer: 603917,
			},
		},
	],
	rarity: "Rare",
	dexId: [244],
}

export default card
