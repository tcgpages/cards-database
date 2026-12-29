import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ナゲキ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "自分より 大きな 相手と 出会うと 無性に 投げたくなる。 強くなると 帯を 取り替える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "らんどり" },
			damage: "30×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "せおいなげ" },
			damage: "80-",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンのにげるために必要なエネルギーの数×20ダメージぶん、このワザのダメージは小さくなる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567554,
				tcgplayer: 602778,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567554,
				tcgplayer: 602778,
			},
		},
	],
	rarity: "Common",
	dexId: [538],
}

export default card
