import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "ブイゼル" },
	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "首の 浮き袋を ふくらませ 水面から 顔を だして 辺りの 様子を うかがっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523735,
				tcgplayer: 594263,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [418],
}

export default card
