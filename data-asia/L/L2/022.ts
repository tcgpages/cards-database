import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ベトベター" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "ベトベターが とおったあとは バイきん だらけ なので どんな くさも はえなくなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねばねばえき" },
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンの「にげるエネルギー」は、1個ぶん多くなる。" },
		},
		{
			name: { ja: "ヘドロなげ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669022,
				tcgplayer: 608816,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669022 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669022 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669022 },
		},
	],
	rarity: "Common",
	dexId: [88],
}

export default card
