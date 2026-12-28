import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "メノクラゲ" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "みなもを あてもなく ただよう。 みずのなかでは すがたが みえにくく さされるまで きづかないこともある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まとわりつく" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668802,
				tcgplayer: 608393,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668802 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668802,
				tcgplayer: 608474,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668802 },
		},
	],
	rarity: "Common",
	dexId: [72],
}

export default card
