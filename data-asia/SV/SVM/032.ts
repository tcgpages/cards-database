import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "キャモメ" },
	illustrator: "Mékayu",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "海風を 受けて グライダーのように 滑空する。 冬になると 巣の まわりに エサを 隠す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はばたく" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801259,
				tcgplayer: 630186,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [278],
}

export default card
