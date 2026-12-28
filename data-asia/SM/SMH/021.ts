import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "バクガメス" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "鼻の 孔から 炎や 毒ガスを 吹く。 フンは 爆発物で 色んな 使い道が ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やきこがす" },
			damage: 10,
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "ばくねつほう" },
			damage: 100,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564899,
				tcgplayer: 599236,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [776],
}

export default card
