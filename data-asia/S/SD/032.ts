import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "デンリュウ" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 150,
	types: ["Lightning"],

	description: { ja: "シッポは 強く 明るく 輝く。 船乗りたちの 道しるべ として 昔から 大切に されてきた。" },
	stage: "Stage2",
	evolveFrom: { ja: "モココ" },

	attacks: [
		{
			name: { ja: "せんこうだん" },
			damage: 50,
			cost: ["Lightning"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ライトニングボール" },
			damage: 130,
			cost: ["Lightning", "Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481854,
				tcgplayer: 594939,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [181],
}

export default card
