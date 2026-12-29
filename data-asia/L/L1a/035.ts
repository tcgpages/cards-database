import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ドガース" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "うすい まくじょうの からだには なみだと せきと はなみずが とまらなくなる ガスが いっぱい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "えんまく" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ガスでつつむ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669949,
				tcgplayer: 608038,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669949,
				tcgplayer: 608113,
			},
		},
	],
	rarity: "Common",
	dexId: [109],
}

export default card
