import { Card } from "../../../interfaces"
import Set from "../XYB"

const card: Card = {
	set: Set,
	name: { ja: "ギルガルドEX" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 170,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "マイティシールド" },
			effect: { ja: "このポケモンは、特殊エネルギーがついている相手のポケモンから、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "スラッシュブラスト" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563944,
				tcgplayer: 605117,
			},
		},
	],
	rarity: "None",
	dexId: [681],
}

export default card
