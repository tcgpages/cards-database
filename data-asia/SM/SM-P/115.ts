import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ルガルガン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "素早く 動き 敵を 惑わす。 ツメや キバの ほか タテガミの とがった 岩も 武器の ひとつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イワンコ" },

	attacks: [
		{
			name: { ja: "いわおとし" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "アクセルロック" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598192,
				cardmarket: 468969,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [745],
}

export default card
