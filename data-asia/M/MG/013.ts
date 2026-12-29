import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "ゴースト" },
	illustrator: "Kedamahadaitai Yawarakai",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "ガス状の 舌で なめられると 魂を 取られてしまう。 闇に 隠れて 獲物を 狙う。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴース" },

	attacks: [
		{
			name: { ja: "のろう" },
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンに、ダメカンを3個のせる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732900 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 732901 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [93],
}

export default card
