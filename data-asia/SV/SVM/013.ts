import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "マメバッタ" },
	illustrator: "Ayako Ozaki",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "ジャンプ力を 活かして 相手の 攻撃を かわしながら ダメージを 与える 戦い方が 得意。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うしろげり" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801240,
				tcgplayer: 630167,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [919],
}

export default card
