import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ルガルガン" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "タテガミの 岩は ナイフより 鋭い 切れ味。 欠けた 破片は お守り として 大切に される。" },
	stage: "Stage1",
	evolveFrom: { ja: "イワンコ" },

	attacks: [
		{
			name: { ja: "いわおとし" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 150,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「スラッシュダウン」が使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481964,
				tcgplayer: 594961,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [745],
}

export default card
