import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "フシギダネ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "うまれてから しばらくの あいだは せなかの タネから えいようを もらって おおきく そだつ。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "つるをゆらす" },
			cost: [],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "タネマシンガン" },
			damage: "10×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698769 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698769,
				tcgplayer: 605891,
			},
		},
	],
	rarity: "Common",
	dexId: [1],
}

export default card
