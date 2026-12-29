import { Card } from "../../../interfaces"
import Set from "../Bk"

const card: Card = {
	set: Set,
	name: { ja: "ゼニガメ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "うまれたては やわらかい こうらも すぐに ゆびでつつくと はじくほどの だんりょくせいを もつようになる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "こうらアタック" },
			damage: 40,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669894,
				tcgplayer: 609427,
			},
		},
	],
	rarity: "None",
	dexId: [7],
}

export default card
