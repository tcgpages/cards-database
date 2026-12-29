import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "スイクン" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "いっしゅんで きたなく にごった みずも きよめる ちからをもつ。 きたかぜの うまれかわり という。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぜったいれいど" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手のバトルポケモンは、ワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608599,
				cardmarket: 566200,
			},
		},
	],
	rarity: "Promo",
	dexId: [245],
}

export default card
