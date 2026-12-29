import { Card } from "../../../interfaces"
import Set from "../MBD"

const card: Card = {
	set: Set,
	name: { ja: "マホイップ" },
	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "マホイップが デコレーションした スイーツは 深みのある あまさで 食べた みんなを 幸せにする。" },
	stage: "Stage1",
	evolveFrom: { ja: "マホミル" },

	attacks: [
		{
			name: { ja: "スイーツサークル" },
			damage: "20×",
			cost: ["Psychic"],
			effect: { ja: "自分の場のポケモンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 660153 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [869],
}

export default card
