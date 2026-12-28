import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "オンバーンex" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 270,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "オンバット" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ひるがえす" },
			damage: 50,
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "ソニックブラスト" },
			damage: 220,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801356,
				tcgplayer: 630267,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [715],
}

export default card
