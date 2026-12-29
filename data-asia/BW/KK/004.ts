import { Card } from "../../../interfaces"
import Set from "../KK"

const card: Card = {
	set: Set,
	name: { ja: "スイクン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "世界中を 駆け巡り 汚れた 水を 清めている。 北風と ともに 走り去る。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "しんぴのまもり" },
			effect: { ja: "このポケモンは、「ポケモンEX」からワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "オーロラビーム" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604732,
				cardmarket: 567497,
			},
		},
	],
	rarity: "None",
	dexId: [245],
}

export default card
