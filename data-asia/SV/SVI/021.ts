import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "デンリュウ" },
	illustrator: "GIDORA",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning"],

	description: { ja: "シッポは 強く 明るく 輝く。  船乗りたちの 道しるべ として  昔から 大切に されてきた。" },
	stage: "Stage2",
	evolveFrom: { ja: "モココ" },

	attacks: [
		{
			name: { ja: "ライトニングボール" },
			damage: 110,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761041,
				tcgplayer: 593383,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [181],
}

export default card
