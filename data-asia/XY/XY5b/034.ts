import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "チョンチー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "２つの 触手の 先から プラスと マイナスの 電気を 流して 相手を しびれさせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563788,
				tcgplayer: 603734,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563788,
				tcgplayer: 603734,
			},
		},
	],
	rarity: "Common",
	dexId: [170],
}

export default card
