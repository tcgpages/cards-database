import { Card } from "../../../interfaces"
import Set from "../KLD"

const card: Card = {
	set: Set,
	name: { ja: "エアームド" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "鉄のような 硬い よろいに おおわれている。 時速３００キロの スピードで 大空を 飛び回る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かぎづめ" },
			damage: 20,
			cost: ["Metal"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
		{
			name: { ja: "ドリルくちばし" },
			damage: 50,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604847,
				cardmarket: 568946,
			},
		},
	],
	rarity: "None",
	dexId: [227],
}

export default card
