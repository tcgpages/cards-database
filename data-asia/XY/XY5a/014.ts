import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "マグマッグ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "溶岩で できた 体を 持つ。 絶えず 動いていないと 体が 冷えて 固まってしまうのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "くさをもやす" },
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンについている草エネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563848,
				tcgplayer: 603704,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563848,
				tcgplayer: 603704,
			},
		},
	],
	rarity: "Common",
	dexId: [218],
}

export default card
