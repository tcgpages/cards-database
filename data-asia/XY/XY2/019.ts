import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "タマザラシ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "まだ 上手に 泳げず 転がったほうが 速く 動ける。 うれしいと みんなで 手をたたく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アイスボール" },
			damage: 20,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564322,
				tcgplayer: 603408,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564322,
				tcgplayer: 603408,
			},
		},
	],
	rarity: "Common",
	dexId: [363],
}

export default card
