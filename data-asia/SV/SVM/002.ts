import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "クサイハナ" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "よだれのように 見える 甘い蜜。  とても ねばねば しており 触れると  いつまでも まとわりつく。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナゾノクサ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "さんぶざきエナジー" },
			effect: {
				ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分の山札を上から3枚見て、その中から基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。残りのカードは山札にもどして切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "よだれ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801229,
				tcgplayer: 630156,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [44],
}

export default card
