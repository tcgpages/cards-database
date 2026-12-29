import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "カポエラー" },
	illustrator: "GOTO minori",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "ツノを 軸に 回転しながら 華麗な キックを お見舞いする。 ツノは 生涯 伸び続ける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれげり" },
			damage: "10×",
			cost: ["Fighting"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
		{
			name: { ja: "ガッツファイト" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735205 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [237],
}

export default card
