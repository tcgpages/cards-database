import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ネンドール" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "２万年前の 古代人が 泥で 作った 人形に 命が 宿ったと 言われている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤジロン" },

	attacks: [
		{
			name: { ja: "まきもどす" },
			cost: ["Psychic"],
			effect: { ja: "相手の進化しているポケモン全員の上から、それぞれ「進化カード」を1枚ずつはがして退化させる。はがしたカードは、相手の手札にもどす。" },
		},
		{
			name: { ja: "はかいこうせん" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563545,
				tcgplayer: 603909,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563545,
				tcgplayer: 603909,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [344],
}

export default card
