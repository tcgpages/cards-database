import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ニンフィア" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "リボンのような 触角から 気持ちを 和らげる 波動を 送りこみ 戦いを やめさせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "くるくるリボン" },
			damage: 30,
			cost: ["Fairy"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
		{
			name: { ja: "エコーボイス" },
			damage: 50,
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「エコーボイス」のダメージは「+50」される。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564122,
				tcgplayer: 603530,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564122 },
		},
	],
	rarity: "Rare",
	dexId: [700],
}

export default card
