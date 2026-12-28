import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ココガラ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "どんな 強敵にも 挑みかかる 勇敢な 性質。 返り討ちに 遭いながらも 鍛えられていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はばたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かっくう" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482099,
				tcgplayer: 594988,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [821],
}

export default card
