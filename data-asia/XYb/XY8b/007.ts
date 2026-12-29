import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "メェークル" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "水と 太陽が あれば 背中の 葉っぱで エネルギーが 作れるので エサを 食べなくても 平気なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はっぱカッター" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "つきあげる" },
			damage: "20+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563390,
				tcgplayer: 604115,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563390 },
		},
	],
	rarity: "Common",
	dexId: [672],
}

export default card
