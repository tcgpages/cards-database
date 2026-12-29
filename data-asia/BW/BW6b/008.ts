import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "チュリネ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "抜け落ちても すぐに 生えてくる 頭の はっぱは とても 苦いが かじれば すぐ 元気に なれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねむりごな" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568404,
				tcgplayer: 601623,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568404,
				tcgplayer: 601623,
			},
		},
	],
	rarity: "Common",
	dexId: [548],
}

export default card
