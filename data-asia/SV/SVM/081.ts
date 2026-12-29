import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ドーミラー" },
	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "古い お墓から みつかる。 背中の 模様には 神秘的な 力が 宿っていると いわれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801324,
				tcgplayer: 630235,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [436],
}

export default card
