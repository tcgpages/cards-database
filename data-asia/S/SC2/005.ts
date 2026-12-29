import { Card } from "../../../interfaces"
import Set from "../SC2"

const card: Card = {
	set: Set,
	name: { ja: "タンドン" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "およそ４００年前に 炭鉱で 見つかった。 体の ほとんどが 石炭と 同じ 成分。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 594282 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [837],
}

export default card
