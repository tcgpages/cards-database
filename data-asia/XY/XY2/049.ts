import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "フォレトス" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "鋼鉄の 殻で 守られている。 すきまから 目玉が のぞいているが 中身の 正体は ナゾのまま。" },
	stage: "Stage1",
	evolveFrom: { ja: "クヌギダマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "トゲのあめ" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。相手のポケモン全員に、ダメカンをそれぞれ1個ずつのせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "アイアンフォール" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンのにげるために必要なエネルギーの数×20ダメージを追加。" },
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
				cardmarket: 564352,
				tcgplayer: 603353,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564352 },
		},
	],
	rarity: "Uncommon",
	dexId: [205],
}

export default card
