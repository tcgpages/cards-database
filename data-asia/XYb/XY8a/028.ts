import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ココロモリ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "オスが メスに 求愛するとき 発する 超音波を 浴びると とても 楽しい 気分になる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コロモリ" },

	attacks: [
		{
			name: { ja: "おんぱぞうふく" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「エコーリターン」のダメージは「+60」される。" },
		},
		{
			name: { ja: "エコーリターン" },
			damage: 60,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げウラなら、このポケモンと、ついているすべてのカードを、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563346,
				tcgplayer: 604047,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563346 },
		},
	],
	rarity: "Common",
	dexId: [528],
}

export default card
