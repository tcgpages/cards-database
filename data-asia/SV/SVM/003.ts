import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ラフレシア" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "花びらが 大きいほど  たくさん 花粉を 出すが  頭が 重たくて 疲れてしまうという。" },
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "まんかいエナジー" },
			effect: {
				ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分の山札を上から8枚見て、その中から基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。残りのカードは山札にもどして切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ソーラービーム" },
			damage: 90,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801230,
				tcgplayer: 630157,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [45],
}

export default card
