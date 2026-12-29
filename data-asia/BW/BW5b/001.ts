import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ハネッコ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],

	description: { ja: "風に 流されて 漂う。 野山に ハネッコが 集まりだすと 春が 訪れると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねまくる" },
			damage: "10×",
			cost: ["Grass"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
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
				cardmarket: 569075,
				tcgplayer: 601499,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569075 },
		},
	],
	rarity: "Common",
	dexId: [187],
}

export default card
