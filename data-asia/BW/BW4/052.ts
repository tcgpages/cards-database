import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "シュバルゴ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "高速で 飛び回り 鋭い やりで 相手を 突く。 不利な 相手にも 勇敢に 立ち向かう。" },
	stage: "Stage1",
	evolveFrom: { ja: "カブルモ" },

	attacks: [
		{
			name: { ja: "ねらいおとす" },
			damage: 30,
			cost: ["Metal"],
			effect: { ja: "ダメージを与える前に、相手のバトルポケモンについている「ポケモンのどうぐ」をトラッシュする。" },
		},
		{
			name: { ja: "きへいのやり" },
			damage: 70,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンの弱点はなくなる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569285,
				tcgplayer: 601382,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [589],
}

export default card
