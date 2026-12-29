import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ボルテージアップ" },
			effect: { ja: "自分の番に何回でも使える。自分のポケモンについている雷エネルギーを一個、このポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "100まんボルト" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608583,
				cardmarket: 566158,
			},
		},
	],
	rarity: "Promo",
	dexId: [26],
}

export default card
